import joblib

from load_data import load_data
from dataset_schema import FEATURE_COLUMNS, TARGET_COLUMN

from config import (
    RANDOM_FOREST_PATH,
    LOGISTIC_REGRESSION_PATH
)

from shap_explainer import main as run_shap


def main():

    print("\n========== FINAL MODEL COMPATIBILITY TEST ==========")

    # 1. Load dataset
    df = load_data()

    X = df[FEATURE_COLUMNS].copy()
    y = df[TARGET_COLUMN].copy()

    if X.shape[1] != 13:
        raise ValueError("Expected exactly 13 features.")

    if TARGET_COLUMN in X.columns:
        raise ValueError("Target column found inside features.")

    print("\nDataset validation passed.")
    print("Feature count:", X.shape[1])
    print("Target column:", TARGET_COLUMN)

    # Use one startup as test input
    sample = X.iloc[[0]]

    # 2. Load Random Forest
    rf_model = joblib.load(RANDOM_FOREST_PATH)

    rf_prediction = rf_model.predict(sample)[0]

    print("\nRandom Forest:")
    print("Model loaded successfully.")
    print("Prediction:", rf_prediction)

    # 3. Load Logistic Regression
    lr_model = joblib.load(LOGISTIC_REGRESSION_PATH)

    lr_prediction = lr_model.predict(sample)[0]

    print("\nLogistic Regression:")
    print("Model loaded successfully.")
    print("Prediction:", lr_prediction)

    # 4. Verify both models return valid predictions
    allowed_outcomes = {"Success", "Failure"}

    if rf_prediction not in allowed_outcomes:
        raise ValueError("Invalid Random Forest prediction.")

    if lr_prediction not in allowed_outcomes:
        raise ValueError("Invalid Logistic Regression prediction.")

    print("\nBoth model predictions are valid.")

    # 5. Run SHAP explanation
    print("\n========== SHAP INTEGRATION TEST ==========")

    run_shap()

    print("\n========== FINAL RESULT ==========")
    print("Random Forest: PASSED")
    print("Logistic Regression: PASSED")
    print("SHAP: PASSED")
    print("All compatibility checks completed successfully.")


if __name__ == "__main__":
    main()