from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse

from model_service import get_model_info, predict
from explain_service import explain
from schemas import PredictionRequest

app = FastAPI(
    title="StartupPilot API",
    version="1.0.0",
    description="Startup outcome prediction using the currently trained model package.",
)


@app.get("/health")
def health():
    return {"status": "healthy", "service": "StartupPilot API"}


@app.get("/api/model-info")
def model_info():
    try:
        return get_model_info()
    except Exception as exc:
        raise HTTPException(status_code=503, detail={
            "code": "MODEL_NOT_READY",
            "message": "Models are not ready. Train both models for the selected dataset mode and restart the API.",
            "reason": str(exc),
        }) from exc


@app.post("/api/predict")
def predict_startup(request: PredictionRequest):
    try:
        results = predict(request.features)
        return {"status": "success", "results": results}
    except ValueError as exc:
        raise HTTPException(status_code=422, detail={
            "code": "INVALID_FEATURE_INPUT",
            "message": "The submitted features do not match the active model schema.",
            "details": exc.args[0] if exc.args else str(exc),
        }) from exc
    except Exception as exc:
        raise HTTPException(status_code=503, detail={
            "code": "PREDICTION_UNAVAILABLE",
            "message": "The prediction service is not ready. Check model files and restart the API.",
        }) from exc


@app.post("/api/predict/explain")
def predict_with_explanation(request: PredictionRequest):
    try:
        results = predict(request.features)
        factors = explain(request.features)
        return {"status": "success", "results": results, "factors": factors}
    except ValueError as exc:
        raise HTTPException(status_code=422, detail={
            "code": "INVALID_FEATURE_INPUT",
            "message": "The submitted features do not match the active model schema.",
            "details": exc.args[0] if exc.args else str(exc),
        }) from exc
    except Exception as exc:
        raise HTTPException(status_code=503, detail={
            "code": "EXPLANATION_UNAVAILABLE",
            "message": "Prediction explanation is temporarily unavailable. Check the model and SHAP installation.",
        }) from exc
