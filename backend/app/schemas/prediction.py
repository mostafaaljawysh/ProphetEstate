from pydantic import BaseModel, Field, ConfigDict
from typing import Optional

class PredictionRequest(BaseModel):
    location: str = Field(..., description="Property location/city name")
    carpet_area_sqft: float = Field(..., gt=0, le=50000, description="Usable/Carpet area in square feet")
    floor_num: int = Field(default=1, ge=-2, le=100, description="Floor level (0 for Ground, -1 for Basement)")
    bathroom: int = Field(default=2, ge=1, le=20, description="Number of bathrooms")
    balcony: int = Field(default=1, ge=0, le=20, description="Number of balconies")
    furnishing: str = Field(default="Semi-Furnished", description="Furnishing status (Furnished, Semi-Furnished, Unfurnished)")
    transaction: str = Field(default="Resale", description="Transaction type (Resale, New Property, Other)")
    ownership: str = Field(default="Freehold", description="Ownership type (Freehold, Leasehold, Co-operative Society, Power Of Attorney)")
    facing: str = Field(default="East", description="Property facing direction (East, North, North - East, West, South, etc.)")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "location": "bangalore",
                "carpet_area_sqft": 1200.0,
                "floor_num": 3,
                "bathroom": 2,
                "balcony": 1,
                "furnishing": "Semi-Furnished",
                "transaction": "Resale",
                "ownership": "Freehold",
                "facing": "East"
            }
        }
    )

class PredictionResponse(BaseModel):
    predicted_price: float = Field(..., description="Predicted house price in INR (Rupees)")
    formatted_price_inr: str = Field(..., description="Human-readable price in Lakhs / Crores")
    price_per_sqft: float = Field(..., description="Predicted price per square foot")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "predicted_price": 8500000.0,
                "formatted_price_inr": "₹85.00 Lakhs",
                "price_per_sqft": 7083.33
            }
        }
    )

class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    version: str
