import joblib
import pandas as pd

from config import (
    FEATURE_COLUMNS,
    RANDOM_FOREST_PATH,
    LOGISTIC_REGRESSION_PATH
)


# 1. Prepare startup information
startup_data = {
    "founders_prior_startup_experience": "mixed",
    "technical_founder_present": "yes",
    "founding_team_size_range": "small_team",
    "role_clarity_score": "high",
    "decision_authority_defined": "yes",
    "problem_validation_level": "prototype_tested",
    "market_competition_awareness": "clear_known_competitors",
    "target_customer_definition_clarity": "very_clear",
    "value_proposition_specificity": "highly_unique",
    "execution_plan_detail_level": "milestone_based",
    "resource_availability_level": "adequate",
    "timeline_realism_score": "realistic",
    "early_metrics_defined": "yes"
}


# 2. Validate and prepare input
missing_features = [
    feature for feature in FEATURE_COLUMNS
    if feature not in startup_data
]

if missing_features:
    raise ValueError(
        f"Missing startup features: {missing_features}"
    )

df_input = pd.DataFrame(
    [startup_data],
    columns=FEATURE_COLUMNS
)


# 3. Load trained models
rf_model = joblib.load(RANDOM_FOREST_PATH)
logreg_model = joblib.load(LOGISTIC_REGRESSION_PATH)


# 4. Prediction function
def predict_startup(model, model_name):

    prediction = model.predict(df_input)[0]

    probabilities = model.predict_proba(df_input)[0]

    classes = list(model.classes_)

    success_index = classes.index("Success")
    failure_index = classes.index("Failure")

    success_probability = probabilities[success_index]
    failure_probability = probabilities[failure_index]

    print(f"\n========== {model_name} ==========")

    print(f"Predicted Outcome: {prediction}")

    print(
        f"Success Probability: "
        f"{success_probability * 100:.2f}%"
    )

    print(
        f"Failure Probability: "
        f"{failure_probability * 100:.2f}%"
    )


# 5. Predict using both models
predict_startup(rf_model, "RANDOM FOREST")

predict_startup(logreg_model, "LOGISTIC REGRESSION")