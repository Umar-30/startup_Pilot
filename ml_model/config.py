#config.py

# Path to dataset
DATASET_PATH = "data/startup_data.csv"

# Target column
TARGET_COLUMN = "Outcome"  # updated to match CSV

# Feature columns grouped logically
TEAM_CAPABILITY_COLUMNS = [
    "founders_prior_startup_experience",
    "technical_founder_present",  # updated
    "founding_team_size_range",   # updated
    "role_clarity_score",
    "decision_authority_defined"
]

MARKET_REALITY_COLUMNS = [
    "problem_validation_level",
    "market_competition_awareness",
    "target_customer_definition_clarity",
    "value_proposition_specificity"
]

EXECUTION_READINESS_COLUMNS = [
    "execution_plan_detail_level",
    "resource_availability_level",
    "timeline_realism_score",
    "early_metrics_defined"
]
