from datetime import datetime, timezone
from contextlib import asynccontextmanager
import traceback

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.services.model_loader import load_models
from app.services.prediction_service import predict_startup
from app.schemas.prediction import PredictionRequest


@asynccontextmanager
async def lifespan(app: FastAPI):
    load_models()
    yield
    print("StartupPilot API shutting down.")


app = FastAPI(
    title="StartupPilot API",
    description="Startup outcome prediction using Random Forest and Logistic Regression.",
    version="1.0.0",
    lifespan=lifespan
)


# Frontend access: local development + Vercel production
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://startup-pilot-snowy.vercel.app/"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "models": {
            "random_forest": "loaded",
            "logistic_regression": "loaded"
        }
    }


@app.post("/api/predict")
def predict(request: PredictionRequest):
    try:
        result = predict_startup(request)

        return {
            **result,
            "debug_timestamp": datetime.now(timezone.utc).isoformat()
        }

    except Exception as error:
        print("\n========== PREDICTION ERROR ==========")
        traceback.print_exc()
        print("======================================\n")

        raise HTTPException(
            status_code=500,
            detail=f"{type(error).__name__}: {str(error)}"
        )