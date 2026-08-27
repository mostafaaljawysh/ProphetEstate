from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import engine
from app.models.user import User  # noqa: F401 – registers the model for metadata
from app.core.database import Base
from app.api.routes import prediction, auth
from app.services.inference import model_service
from app.utils.logging_config import setup_logging

logger = setup_logging()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create DB tables
    Base.metadata.create_all(bind=engine)
    # Load ML model
    logger.info("Initializing House Price Prediction API...")
    try:
        model_service.load_model()
    except Exception as e:
        logger.error(f"Failed to load model during startup: {e}")
    yield
    logger.info("Shutting down API service.")

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="End-to-End House Price Prediction FastAPI backend powered by Scikit-Learn Pipeline.",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routes
app.include_router(auth.router)
app.include_router(prediction.router, tags=["Predictions"])

@app.get("/")
def root():
    return {
        "message": "Welcome to the House Price Prediction API",
        "docs_url": "/docs",
        "health_url": "/health"
    }
