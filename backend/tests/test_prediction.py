import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.services.inference import model_service
from app.core.database import Base, get_db

# ── In-memory SQLite for tests ──────────────────────────────────────────────
SQLALCHEMY_TEST_URL = "sqlite:///./test_prediction.db"

engine_test = create_engine(
    SQLALCHEMY_TEST_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine_test)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


@pytest.fixture(autouse=True, scope="module")
def setup_env():
    Base.metadata.create_all(bind=engine_test)
    app.dependency_overrides[get_db] = override_get_db
    model_service.load_model()
    yield
    Base.metadata.drop_all(bind=engine_test)
    app.dependency_overrides.clear()


client = TestClient(app)


def _get_auth_headers():
    """Register + log in a test user and return Authorization headers."""
    client.post("/auth/signup", json={"email": "testpredict@example.com", "password": "testpass123"})
    res = client.post("/auth/login", json={"email": "testpredict@example.com", "password": "testpass123"})
    token = res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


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
    headers = _get_auth_headers()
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
    response = client.post("/predict", json=payload, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert "predicted_price" in data
    assert "formatted_price_inr" in data
    assert "price_per_sqft" in data
    assert isinstance(data["predicted_price"], (int, float))
    assert data["predicted_price"] > 0
    assert "₹" in data["formatted_price_inr"]


def test_predict_without_token_returns_403():
    """Verify POST /predict without auth token returns 401/403"""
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
    assert response.status_code in (401, 403)


def test_predict_unknown_location_fallback():
    """Verify POST /predict handles unknown location gracefully by falling back to 'other'"""
    headers = _get_auth_headers()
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
    response = client.post("/predict", json=payload, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["predicted_price"] > 0


def test_predict_invalid_area():
    """Verify POST /predict returns 422 Unprocessable Entity when area <= 0"""
    headers = _get_auth_headers()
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
    response = client.post("/predict", json=payload, headers=headers)
    assert response.status_code == 422


def test_predict_missing_required_fields():
    """Verify POST /predict returns 422 when required fields are missing"""
    headers = _get_auth_headers()
    payload = {"floor_num": 1}
    response = client.post("/predict", json=payload, headers=headers)
    assert response.status_code == 422
