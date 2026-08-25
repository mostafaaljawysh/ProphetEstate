import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.services.inference import model_service

# Load model for tests
@pytest.fixture(scope="session", autouse=True)
def init_model():
    model_service.load_model()

client = TestClient(app)

def test_health_endpoint():
    """Verify GET /health returns 200 and model_loaded=True"""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["model_loaded"] is True
    assert "version" in data

def test_predict_valid_request():
    """Verify POST /predict succeeds with valid property attributes"""
    payload = {
        "location": "bangalore",
        "carpet_area_sqft": 1250.0,
        "floor_num": 3,
        "bathroom": 2,
        "balcony": 1,
        "furnishing": "Semi-Furnished",
        "transaction": "Resale",
        "ownership": "Freehold",
        "facing": "East"
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "predicted_price" in data
    assert "formatted_price_inr" in data
    assert "price_per_sqft" in data
    assert isinstance(data["predicted_price"], (int, float))
    assert data["predicted_price"] > 0
    assert "₹" in data["formatted_price_inr"]

def test_predict_unknown_location_fallback():
    """Verify POST /predict handles unknown location gracefully by falling back to 'other'"""
    payload = {
        "location": "unknown_village_999",
        "carpet_area_sqft": 1000.0,
        "floor_num": 1,
        "bathroom": 2,
        "balcony": 1,
        "furnishing": "Unfurnished",
        "transaction": "New Property",
        "ownership": "Freehold",
        "facing": "North"
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["predicted_price"] > 0

def test_predict_invalid_area():
    """Verify POST /predict returns 422 Unprocessable Entity when area <= 0"""
    payload = {
        "location": "bangalore",
        "carpet_area_sqft": 0.0,  # Invalid
        "floor_num": 1,
        "bathroom": 2,
        "balcony": 1,
        "furnishing": "Furnished",
        "transaction": "Resale",
        "ownership": "Freehold",
        "facing": "East"
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 422

def test_predict_missing_required_fields():
    """Verify POST /predict returns 422 when required fields are missing"""
    payload = {
        "floor_num": 1
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 422
