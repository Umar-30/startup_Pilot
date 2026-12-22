import os
from pathlib import Path

from dataset_schema import FEATURE_COLUMNS, TARGET_COLUMN

BASE_DIR = Path(__file__).resolve().parent

# Change only this value when switching training datasets:
# "development" or "research".
DATASET_MODE = "development"

DATA_DIR = BASE_DIR / "data"
DEVELOPMENT_DATASET_PATH = DATA_DIR / "startup_data.csv"
RESEARCH_DATASET_PATH = DATA_DIR / "startup_research_data.csv"

if DATASET_MODE == "development":
    DATASET_PATH = DEVELOPMENT_DATASET_PATH
elif DATASET_MODE == "research":
    DATASET_PATH = RESEARCH_DATASET_PATH
else:
    raise ValueError(f"Invalid DATASET_MODE: {DATASET_MODE!r}")

ENCODED_DATASET_PATH = DATA_DIR / f"startup_dataset_encoded_{DATASET_MODE}.csv"
MODEL_DIR = Path(os.environ.get("STARTUP_MODEL_DIR", BASE_DIR / "models"))
RANDOM_FOREST_PATH = MODEL_DIR / "startup_success_model.pkl"
LOGISTIC_REGRESSION_PATH = MODEL_DIR / "logistic_regression_model.pkl"
LOGISTIC_SCALER_PATH = MODEL_DIR / "logistic_scaler.pkl"  # legacy path; not used by current pipeline

__all__ = [
    "BASE_DIR", "DATA_DIR", "DATASET_MODE", "DATASET_PATH",
    "DEVELOPMENT_DATASET_PATH", "RESEARCH_DATASET_PATH",
    "ENCODED_DATASET_PATH", "MODEL_DIR", "RANDOM_FOREST_PATH",
    "LOGISTIC_REGRESSION_PATH", "LOGISTIC_SCALER_PATH",
    "FEATURE_COLUMNS", "TARGET_COLUMN",
]
