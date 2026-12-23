import sys
from pathlib import Path

import numpy as np
import pandas as pd
import shap

# Make the ML model folder importable.
PROJECT_ROOT = Path(__file__).resolve().parents[1]
ML_MODEL_DIR = PROJECT_ROOT / "ml_model"
sys.path.insert(0, str(ML_MODEL_DIR))

from app.services.model_loader import load_models
from app.services.prediction_service import (
    explain_random_forest,
    explain_logistic_regression,
)
from dataset_schema import FEATURE_COLUMNS


FEATURES = {
    "founders_prior_startup_experience": "none",
    "technical_founder_present": "yes",
    "founding_team_size_range": "solo",
    "role_clarity_score": "high",
    "decision_authority_defined": "yes",
    "problem_validation_level": "assumed",
    "market_competition_awareness": "clear_known_competitors",
    "target_customer_definition_clarity": "somewhat_clear",
    "value_proposition_specificity": "differentiated",
    "execution_plan_detail_level": "basic_plan",
    "resource_availability_level": "limited",
    "timeline_realism_score": "over_optimistic",
    "early_metrics_defined": "no",
}


def check_result(name, actual, expected, tolerance=1e-5):
    difference = abs(actual - expected)

    status = "PASS" if difference <= tolerance else "CHECK"

    print(f"{name}: {status}")
    print(f"  Actual:    {actual:.8f}")
    print(f"  Expected:  {expected:.8f}")
    print(f"  Difference: {difference:.8f}")

    return difference <= tolerance


def get_success_index(model):
    return list(model.classes_).index("Success")


def get_success_base_value(explainer, success_index):
    base = np.asarray(explainer.expected_value)

    if base.ndim == 0:
        return float(base)

    return float(base.reshape(-1)[success_index])


def main():

    print("\n========== STARTUPPILOT EXPLANATION VALIDATION ==========\n")

    # Load both trained models.
    models = load_models()

    rf_model = models["random_forest"]
    lr_model = models["logistic_regression"]

    # Prepare exactly the same input used in the API test.
    raw_data = pd.DataFrame(
        [FEATURES],
        columns=FEATURE_COLUMNS
    )

    # =====================================================
    # RANDOM FOREST VALIDATION
    # =====================================================

    print("\n--- RANDOM FOREST ---")

    rf_prediction = rf_model.predict(raw_data)[0]
    rf_probability = rf_model.predict_proba(raw_data)[0]

    rf_success_index = get_success_index(rf_model)
    rf_success_probability = float(
        rf_probability[rf_success_index]
    )

    rf_transformed = rf_model.named_steps[
        "preprocessor"
    ].transform(raw_data)

    rf_explanation = explain_random_forest(
        rf_model,
        rf_transformed
    )

    rf_contribution_sum = sum(
        factor["contribution"]
        for factor in rf_explanation["factors"]
    )

    rf_classifier = rf_model.named_steps["classifier"]
    rf_explainer = shap.TreeExplainer(rf_classifier)

    rf_base_value = get_success_base_value(
        rf_explainer,
        rf_success_index
    )

    rf_reconstructed_probability = (
        rf_base_value + rf_contribution_sum
    )

    print("Prediction:", rf_prediction)
    print("Success probability:", rf_success_probability)
    print("SHAP baseline:", rf_base_value)
    print("Sum of contributions:", rf_contribution_sum)

    rf_pass = check_result(
        "RF SHAP reconstruction",
        rf_reconstructed_probability,
        rf_success_probability,
        tolerance=1e-4
    )

    print(
        "Number of explained features:",
        len(rf_explanation["factors"])
    )

    # =====================================================
    # LOGISTIC REGRESSION VALIDATION
    # =====================================================

    print("\n--- LOGISTIC REGRESSION ---")

    lr_prediction = lr_model.predict(raw_data)[0]

    lr_success_index = get_success_index(lr_model)

    lr_probability = lr_model.predict_proba(raw_data)[0]
    lr_success_probability = float(
        lr_probability[lr_success_index]
    )

    lr_explanation = explain_logistic_regression(
        lr_model,
        raw_data
    )

    lr_contribution_sum = sum(
        factor["contribution"]
        for factor in lr_explanation["factors"]
    )

    lr_classifier = lr_model.named_steps["classifier"]

    # For binary logistic regression, the coefficient and
    # intercept represent classes_[1].
    multiplier = 1 if lr_success_index == 1 else -1

    lr_success_intercept = float(
        lr_classifier.intercept_[0] * multiplier
    )

    lr_reconstructed_log_odds = (
        lr_success_intercept + lr_contribution_sum
    )

    lr_actual_log_odds = float(
        lr_model.decision_function(raw_data)[0]
    ) * multiplier

    print("Prediction:", lr_prediction)
    print("Success probability:", lr_success_probability)
    print("Success-oriented intercept:", lr_success_intercept)
    print("Sum of contributions:", lr_contribution_sum)

    lr_pass = check_result(
        "LR log-odds reconstruction",
        lr_reconstructed_log_odds,
        lr_actual_log_odds,
        tolerance=1e-5
    )

    # =====================================================
    # FEATURE COUNT VALIDATION
    # =====================================================

    print("\n--- FEATURE COUNT ---")

    rf_count = len(rf_explanation["factors"])
    lr_count = len(lr_explanation["factors"])
    expected_count = len(FEATURE_COLUMNS)

    print("Expected features:", expected_count)
    print("Random Forest factors:", rf_count)
    print("Logistic Regression factors:", lr_count)

    count_pass = (
        rf_count == expected_count
        and lr_count == expected_count
    )

    print(
        "Feature count:",
        "PASS" if count_pass else "FAILED"
    )

    # =====================================================
    # FINAL RESULT
    # =====================================================

    print("\n========== FINAL VALIDATION ==========")

    print("Random Forest:", "PASS" if rf_pass else "CHECK")
    print("Logistic Regression:", "PASS" if lr_pass else "CHECK")
    print("Feature mapping:", "PASS" if count_pass else "FAILED")

    if rf_pass and lr_pass and count_pass:
        print("\nAll validation checks passed.")
    else:
        print("\nSome checks need investigation.")

    print("\n======================================\n")


if __name__ == "__main__":
    main()