from pathlib import Path
import sys

import joblib


# -------------------------------------------------
# PROJECT PATHS
# -------------------------------------------------

PROJECT_ROOT = Path(__file__).resolve().parents[3]
ML_MODEL_DIR = PROJECT_ROOT / "ml_model"

# Allow Python to import existing ML configuration files.
if str(ML_MODEL_DIR) not in sys.path:
    sys.path.insert(0, str(ML_MODEL_DIR))

from config import (
    RANDOM_FOREST_PATH,
    LOGISTIC_REGRESSION_PATH
)

from dataset_schema import FEATURE_COLUMNS


# -------------------------------------------------
# MODEL STORAGE
# -------------------------------------------------

MODELS = None


# -------------------------------------------------
# MODEL VALIDATION
# -------------------------------------------------

def validate_model(model, model_name):
    """
    Check whether a saved model has the required
    prediction pipeline components.
    """

    if not hasattr(model, "named_steps"):
        raise ValueError(
            f"{model_name} is not a valid sklearn Pipeline."
        )

    required_steps = ["preprocessor", "classifier"]

    for step in required_steps:
        if step not in model.named_steps:
            raise ValueError(
                f"{model_name} is missing pipeline step: {step}"
            )

    if not hasattr(model, "predict"):
        raise ValueError(
            f"{model_name} does not support predict()."
        )

    if not hasattr(model, "predict_proba"):
        raise ValueError(
            f"{model_name} does not support predict_proba()."
        )

    classes = list(model.classes_)

    if "Success" not in classes or "Failure" not in classes:
        raise ValueError(
            f"{model_name} must support Success and Failure classes. "
            f"Found: {classes}"
        )


# -------------------------------------------------
# LOAD BOTH MODELS
# -------------------------------------------------

def load_models():
    """
    Load both trained models once and reuse them
    for subsequent prediction requests.
    """

    global MODELS

    if MODELS is not None:
        return MODELS

    model_paths = {
        "random_forest": RANDOM_FOREST_PATH,
        "logistic_regression": LOGISTIC_REGRESSION_PATH
    }

    loaded_models = {}

    for model_name, model_path in model_paths.items():

        if not model_path.exists():
            raise FileNotFoundError(
                f"{model_name} model not found: {model_path}"
            )

        model = joblib.load(model_path)

        validate_model(model, model_name)

        loaded_models[model_name] = model

    if len(FEATURE_COLUMNS) != 13:
        raise ValueError(
            f"Expected 13 input features, "
            f"but found {len(FEATURE_COLUMNS)}."
        )

    MODELS = loaded_models

    print("===================================")
    print("StartupPilot ML Models Loaded")
    print("Random Forest: Ready")
    print("Logistic Regression: Ready")
    print(f"Input Features: {len(FEATURE_COLUMNS)}")
    print("===================================")

    return MODELS