# test_single_startup.py
import pandas as pd
import joblib
from config import (
    TEAM_CAPABILITY_COLUMNS,
    MARKET_REALITY_COLUMNS,
    EXECUTION_READINESS_COLUMNS
)

# -------------------------------
# 1. Prepare a single startup input
# -------------------------------
# Replace values below with your startup data
startup_data = {
    "founders_prior_startup_experience": "mixed",       # none / mixed / successful_exit / failed_only
    "technical_founder_present": "yes",                 # yes / no
    "founding_team_size_range": "small",                # solo / small_team / medium_team / large_team
    "role_clarity_score": "high",                       # low / medium / high
    "decision_authority_defined": "yes",                # yes / no
    "problem_validation_level": "prototype_tested",    # assumed / early_adopters / prototype_tested / interviewed_users
    "market_competition_awareness": "clear_known_competitors",  # clear_known_competitors / vague_awareness / claims_no_competition
    "target_customer_definition_clarity": "very_clear", # unclear / somewhat_clear / very_clear
    "value_proposition_specificity": "highly_unique",  # generic / differentiated / highly_unique
    "execution_plan_detail_level": "milestone_based",  # idea_only / basic_plan / milestone_based
    "resource_availability_level": "adequate",         # insufficient / limited / adequate
    "timeline_realism_score": "realistic",            # over_optimistic / moderate / realistic
    "early_metrics_defined": "yes"                     # yes / no
}

df_input = pd.DataFrame([startup_data])

# -------------------------------
# 2. Encode the input exactly like training
# -------------------------------

# Boolean columns
bool_cols = ["technical_founder_present", "decision_authority_defined", "early_metrics_defined"]
for col in bool_cols:
    df_input[col] = df_input[col].map({"yes": 1, "no": 0})

# Ordinal / categorical mappings (must match encode_data.py)
founder_map = {"none": 0, "mixed": 1, "successful_exit": 2, "failed_only": 3}
team_map = {"solo": 0, "small_team": 1, "medium_team": 2, "large_team": 3}
role_map = {"low": 0, "medium": 1, "high": 2}
problem_map = {"assumed": 0, "early_adopters": 1, "prototype_tested": 2, "interviewed_users": 3}
market_map = {"claims_no_competition": 0, "vague_awareness": 1, "clear_known_competitors": 2}
customer_map = {"unclear": 0, "somewhat_clear": 1, "very_clear": 2}
value_map = {"generic": 0, "differentiated": 1, "highly_unique": 2}
plan_map = {"idea_only": 0, "basic_plan": 1, "milestone_based": 2}
resource_map = {"insufficient": 0, "limited": 1, "adequate": 2}
timeline_map = {"over_optimistic": 0, "moderate": 1, "realistic": 2}

df_input["founders_prior_startup_experience"] = df_input["founders_prior_startup_experience"].map(founder_map)
df_input["founding_team_size_range"] = df_input["founding_team_size_range"].map(team_map)
df_input["role_clarity_score"] = df_input["role_clarity_score"].map(role_map)
df_input["problem_validation_level"] = df_input["problem_validation_level"].map(problem_map)
df_input["market_competition_awareness"] = df_input["market_competition_awareness"].map(market_map)
df_input["target_customer_definition_clarity"] = df_input["target_customer_definition_clarity"].map(customer_map)
df_input["value_proposition_specificity"] = df_input["value_proposition_specificity"].map(value_map)
df_input["execution_plan_detail_level"] = df_input["execution_plan_detail_level"].map(plan_map)
df_input["resource_availability_level"] = df_input["resource_availability_level"].map(resource_map)
df_input["timeline_realism_score"] = df_input["timeline_realism_score"].map(timeline_map)

# -------------------------------
# 3. Load trained models
# -------------------------------
rf_model = joblib.load("models/startup_success_model.pkl")
logreg_model = joblib.load("models/logistic_regression_model.pkl")
scaler = joblib.load("models/logistic_scaler.pkl")  # For logistic regression

# -------------------------------
# 4. Random Forest prediction (success/failure + risk %)
# -------------------------------
feature_columns = TEAM_CAPABILITY_COLUMNS + MARKET_REALITY_COLUMNS + EXECUTION_READINESS_COLUMNS
X_rf = df_input[feature_columns]

rf_pred_class = rf_model.predict(X_rf)[0]
rf_pred_prob = rf_model.predict_proba(X_rf)[0][1]  # probability of success

print(f"\nRandom Forest Prediction: {rf_pred_class} (0=Failure, 1=Success)")
print(f"Predicted Success Probability: {rf_pred_prob*100:.2f}%")
print(f"Predicted Risk of Failure: {(1 - rf_pred_prob)*100:.2f}%")

# -------------------------------
# 5. Logistic Regression influence (explainability)
# -------------------------------
X_logreg = scaler.transform(X_rf)
coefficients = pd.DataFrame({
    "Feature": feature_columns,
    "Coefficient": logreg_model.coef_[0]
}).sort_values(by="Coefficient", key=abs, ascending=False)

print("\nFeature influence (sorted by absolute impact):")
print(coefficients)

# Optional: overall influence by index
team_coef = coefficients[coefficients["Feature"].isin(TEAM_CAPABILITY_COLUMNS)]["Coefficient"].sum()
market_coef = coefficients[coefficients["Feature"].isin(MARKET_REALITY_COLUMNS)]["Coefficient"].sum()
execution_coef = coefficients[coefficients["Feature"].isin(EXECUTION_READINESS_COLUMNS)]["Coefficient"].sum()

print("\nOverall influence by indices:")
print(f"Team Capability: {team_coef:.3f}")
print(f"Market Reality: {market_coef:.3f}")
print(f"Execution Readiness: {execution_coef:.3f}")
