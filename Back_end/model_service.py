from __future__ import annotations

import json
from pathlib import Path

import joblib
import pandas as pd

PROJECT_DIR = Path(__file__).resolve().parent.parent
import sys
sys.path.insert(0, str(PROJECT_DIR))
MODEL_DIR = PROJECT_DIR / "ml_model" / "models"

MODEL_FILES = {
    "random_forest": MODEL_DIR / "startup_success_model.pkl",
    "logistic_regression": MODEL_DIR / "logistic_regression_model.pkl",
}

# Stable feature names; the accepted values come from each trained model's
# OneHotEncoder categories and its sidecar metadata, not hardcoded Literals.
from ml_model.dataset_schema import FEATURE_COLUMNS  # noqa: E402

MODELS: dict[str, object] = {}
MODEL_METADATA: dict[str, dict] = {}


def _metadata_path(model_path: Path) -> Path:
    return model_path.with_suffix(model_path.suffix + ".meta.json")


def _load_one(name: str, model_path: Path):
    if not model_path.exists():
        raise FileNotFoundError(f"Trained model is missing: {model_path.name}. Run ml_model/train_all.py.")

    model = joblib.load(model_path)
    if "preprocessor" not in model.named_steps:
        raise ValueError(f"{name} model has no preprocessor pipeline step.")

    metadata_file = _metadata_path(model_path)
    if metadata_file.exists():
        metadata = json.loads(metadata_file.read_text(encoding="utf-8"))
    else:
        # Compatibility fallback for old development artifacts. Retraining creates sidecars.
        encoder = model.named_steps["preprocessor"]
        metadata = {
            "schema_version": "legacy",
            "dataset_mode": "development",
            "feature_columns": FEATURE_COLUMNS,
            "allowed_values": {
                feature: [str(value) for value in values]
                for feature, values in zip(FEATURE_COLUMNS, encoder.categories_)
            },
            "outcome_values": [str(value) for value in model.classes_],
        }

    if metadata.get("feature_columns") != FEATURE_COLUMNS:
        raise ValueError(f"{name} model feature schema does not match the API feature order.")

    encoder_categories = {
        feature: [str(value) for value in values]
        for feature, values in zip(FEATURE_COLUMNS, model.named_steps["preprocessor"].categories_)
    }
    if metadata.get("allowed_values") != encoder_categories:
        raise ValueError(f"{name} model metadata does not match its fitted preprocessing pipeline.")

    return model, metadata


def load_models(force: bool = False):
    global MODELS, MODEL_METADATA
    if MODELS and not force:
        return MODELS

    loaded_models = {}
    loaded_metadata = {}
    for name, path in MODEL_FILES.items():
        model, metadata = _load_one(name, path)
        loaded_models[name] = model
        loaded_metadata[name] = metadata

    # Both algorithms must be trained with the same mode and feature vocabulary.
    rf_meta = loaded_metadata["random_forest"]
    lr_meta = loaded_metadata["logistic_regression"]
    if rf_meta.get("dataset_mode") != lr_meta.get("dataset_mode"):
        raise ValueError("Random Forest and Logistic Regression were trained in different dataset modes.")
    if rf_meta.get("allowed_values") != lr_meta.get("allowed_values"):
        raise ValueError("The two trained models have different feature vocabularies. Retrain both together.")

    MODELS = loaded_models
    MODEL_METADATA = loaded_metadata
    return MODELS


def get_model_info() -> dict:
    load_models()
    metadata = MODEL_METADATA["random_forest"]
    return {
        "active_mode": metadata.get("dataset_mode", "unknown"),
        "schema_version": metadata.get("schema_version"),
        "features": [
            {"name": feature, "allowed_values": metadata["allowed_values"][feature]}
            for feature in FEATURE_COLUMNS
        ],
        "outcomes": metadata.get("outcome_values", ["Failure", "Success"]),
        "models": list(MODELS.keys()),
    }


def validate_features(features: dict) -> dict:
    load_models()
    expected = set(FEATURE_COLUMNS)
    received = set(features)
    missing = sorted(expected - received)
    extra = sorted(received - expected)
    if missing or extra:
        raise ValueError({"missing_features": missing, "extra_features": extra})

    allowed_values = MODEL_METADATA["random_forest"]["allowed_values"]
    cleaned = {}
    invalid = {}
    for feature in FEATURE_COLUMNS:
        value = features[feature]
        if not isinstance(value, str) or not value.strip():
            invalid[feature] = {"received": value, "allowed": allowed_values[feature]}
            continue
        value = value.strip()
        if value not in allowed_values[feature]:
            invalid[feature] = {"received": value, "allowed": allowed_values[feature]}
        cleaned[feature] = value

    if invalid:
        raise ValueError({"invalid_values": invalid})
    return cleaned


def predict(features: dict) -> dict:
    clean_features = validate_features(features)
    data = pd.DataFrame([clean_features], columns=FEATURE_COLUMNS)
    results = {}

    for name, model in load_models().items():
        prediction = str(model.predict(data)[0])
        probabilities = dict(zip(model.classes_, model.predict_proba(data)[0]))
        results[name] = {
            "predicted_outcome": prediction,
            "success_probability": round(float(probabilities["Success"]) * 100, 2),
            "failure_probability": round(float(probabilities["Failure"]) * 100, 2),
        }
    return results
