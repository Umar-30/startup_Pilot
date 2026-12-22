from pathlib import Path

from dataset_schema import (
    FEATURE_COLUMNS,
    TARGET_COLUMN,
    TEAM_CAPABILITY_COLUMNS,
    MARKET_REALITY_COLUMNS,
    EXECUTION_READINESS_COLUMNS
)

BASE_DIR = Path(__file__).resolve().parent

# =====================================
# DATASET MODE
# =====================================

# Choose: "development" or "research"
DATASET_MODE = "development"

# Dataset locations
DEVELOPMENT_DATASET_PATH = (
    BASE_DIR / "data" / "startup_data.csv"
)

RESEARCH_DATASET_PATH = (
    BASE_DIR / "data" / "startup_research_data.csv"
)

# Automatically select dataset
if DATASET_MODE == "development":
    DATASET_PATH = DEVELOPMENT_DATASET_PATH

elif DATASET_MODE == "research":
    DATASET_PATH = RESEARCH_DATASET_PATH

else:
    raise ValueError(
        f"Invalid DATASET_MODE: {DATASET_MODE}"
    )

# Encoded dataset
ENCODED_DATASET_PATH = (
    BASE_DIR / "data" / "startup_dataset_encoded.csv"
)

# Model directory
MODEL_DIR = BASE_DIR / "models"

RANDOM_FOREST_PATH = (
    MODEL_DIR / "startup_success_model.pkl"
)

LOGISTIC_REGRESSION_PATH = (
    MODEL_DIR / "logistic_regression_model.pkl"
)

LOGISTIC_SCALER_PATH = (
    MODEL_DIR / "logistic_scaler.pkl"
)