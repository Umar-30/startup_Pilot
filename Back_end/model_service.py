from pathlib import Path

import joblib
import pandas as pd

MODEL_DIR = Path(__file__).resolve().parent.parent / "ml_model" / "models"

# Order must match ml_model/dataset_schema.py
FEATURES = [
    "founders_prior_startup_experience",
    "technical_founder_present",
    "founding_team_size_range",
    "role_clarity_score",
    "decision_authority_defined",
    "problem_validation_level",
    "market_competition_awareness",
    "target_customer_definition_clarity",
    "value_proposition_specificity",
    "execution_plan_detail_level",
    "resource_availability_level",
    "timeline_realism_score",
    "early_metrics_defined",
]

# Loaded once, reused for every request
MODELS = {
    "random_forest": joblib.load(MODEL_DIR / "startup_success_model.pkl"),
    "logistic_regression": joblib.load(MODEL_DIR / "logistic_regression_model.pkl"),
}


def predict(features: dict) -> dict:
    data = pd.DataFrame([features], columns=FEATURES)
    results = {}

    for name, model in MODELS.items():
        probabilities = dict(zip(model.classes_, model.predict_proba(data)[0]))
        results[name] = {
            "predicted_outcome": str(model.predict(data)[0]),
            "success_probability": round(float(probabilities["Success"]) * 100, 2),
            "failure_probability": round(float(probabilities["Failure"]) * 100, 2),
        }

    return results