import json
from pathlib import Path
import pandas as pd
from app.schemas.prediction import PredictionRequest
from app.core.config import settings

def load_allowed_locations() -> set:
    locations_file = Path(settings.LOCATIONS_PATH)
    if not locations_file.exists():
        # Fallback relative to backend root
        locations_file = Path(__file__).resolve().parent.parent.parent / "locations.json"
    
    if locations_file.exists():
        with open(locations_file, "r", encoding="utf-8") as f:
            return set(json.load(f))
    return set()

ALLOWED_LOCATIONS = load_allowed_locations()

def request_to_dataframe(req: PredictionRequest) -> pd.DataFrame:
    """
    Transforms the incoming PredictionRequest into a single-row pandas DataFrame
    matching exactly the column names and high-cardinality grouping required by
    the Scikit-Learn Pipeline.
    """
    raw_location = req.location.strip().lower()
    
    # Map unknown location to 'other'
    location_grouped = raw_location if (not ALLOWED_LOCATIONS or raw_location in ALLOWED_LOCATIONS) else "other"
    
    data = {
        "carpet_area_sqft": [float(req.carpet_area_sqft)],
        "floor_num": [float(req.floor_num)],
        "bathroom": [float(req.bathroom)],
        "balcony": [float(req.balcony)],
        "location_grouped": [location_grouped],
        "Furnishing": [str(req.furnishing)],
        "Transaction": [str(req.transaction)],
        "Ownership": [str(req.ownership)],
        "facing": [str(req.facing)]
    }
    
    return pd.DataFrame(data)
