import joblib
from pathlib import Path
from typing import Optional, Any
import logging
from app.core.config import settings
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.preprocessing import request_to_dataframe

logger = logging.getLogger("house_price_app")

class ModelService:
    def __init__(self):
        self.model: Optional[Any] = None

    def load_model(self):
        model_path = Path(settings.MODEL_PATH)
        if not model_path.exists():
            # Fallback check relative to backend directory
            model_path = Path(__file__).resolve().parent.parent.parent / "models" / "house_price.pkl"
        
        if not model_path.exists():
            logger.error(f"Model file not found at {model_path}")
            raise FileNotFoundError(f"Model file not found at {model_path}")
        
        logger.info(f"Loading ML pipeline from {model_path}...")
        self.model = joblib.load(model_path)
        logger.info("ML pipeline successfully loaded into memory.")

    def format_inr(self, amount: float) -> str:
        """Formats numerical INR price into Lakhs or Crores representation."""
        if amount >= 1e7:
            crores = amount / 1e7
            return f"₹{crores:.2f} Cr"
        elif amount >= 1e5:
            lakhs = amount / 1e5
            return f"₹{lakhs:.2f} Lac"
        else:
            return f"₹{amount:,.2f}"

    def predict(self, req: PredictionRequest) -> PredictionResponse:
        if self.model is None:
            raise RuntimeError("Model is not loaded. Ensure startup lifespan ran successfully.")
        
        # Build one-row dataframe
        df_row = request_to_dataframe(req)
        
        # Generate prediction via Scikit-Learn Pipeline
        prediction_val = float(self.model.predict(df_row)[0])
        
        # Ensure non-negative price prediction
        prediction_val = max(0.0, prediction_val)
        
        formatted_price = self.format_inr(prediction_val)
        price_per_sqft = round(prediction_val / req.carpet_area_sqft, 2)
        
        return PredictionResponse(
            predicted_price=round(prediction_val, 2),
            formatted_price_inr=formatted_price,
            price_per_sqft=price_per_sqft
        )

model_service = ModelService()
