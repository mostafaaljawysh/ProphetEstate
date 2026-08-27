from fastapi import APIRouter, HTTPException, status, Depends
from app.schemas.prediction import PredictionRequest, PredictionResponse, HealthResponse
from app.services.inference import model_service
from app.core.config import settings
from app.core.security import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/health", response_model=HealthResponse, summary="Health Check")
def health_check():
    """Returns the API health status and confirms whether the ML model is loaded."""
    return HealthResponse(
        status="ok",
        model_loaded=model_service.model is not None,
        version=settings.VERSION
    )

@router.post("/predict", response_model=PredictionResponse, summary="Predict House Price")
def predict_price(
    request: PredictionRequest,
    current_user: User = Depends(get_current_user),
):
    """
    Accepts real estate property features, passes them through the Scikit-Learn
    preprocessing and model pipeline, and returns the predicted price in INR.
    Requires a valid JWT Bearer token.
    """
    try:
        response = model_service.predict(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Inference error: {str(e)}"
        )
