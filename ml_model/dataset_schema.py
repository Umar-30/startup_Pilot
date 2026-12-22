"""Stable feature/column names shared by both dataset modes."""

SCHEMA_VERSION = "2.0"

METADATA_COLUMNS = [
    "startup_id",
    "founding_date",
    "evidence_cutoff_date",
    "outcome_assessment_date",
    "evidence_sources",
    "verification_status",
]

VERIFICATION_STATUSES = ["verified", "pending", "rejected"]
# Only evidence-reviewed records are eligible for supervised model training.
TRAINING_VERIFICATION_STATUSES = ["verified"]

TARGET_COLUMN = "Outcome"
TARGET_VALUES = ["Success", "Failure"]

TEAM_CAPABILITY_COLUMNS = [
    "founders_prior_startup_experience",
    "technical_founder_present",
    "founding_team_size_range",
    "role_clarity_score",
    "decision_authority_defined",
]

MARKET_REALITY_COLUMNS = [
    "problem_validation_level",
    "market_competition_awareness",
    "target_customer_definition_clarity",
    "value_proposition_specificity",
]

EXECUTION_READINESS_COLUMNS = [
    "execution_plan_detail_level",
    "resource_availability_level",
    "timeline_realism_score",
    "early_metrics_defined",
]

FEATURE_COLUMNS = (
    TEAM_CAPABILITY_COLUMNS
    + MARKET_REALITY_COLUMNS
    + EXECUTION_READINESS_COLUMNS
)

# Development-mode vocabulary is retained as a strict check for the existing
# development CSV. Research-mode vocabulary is discovered from verified,
# complete research rows so new legitimate categories do not require code edits.
DEVELOPMENT_CATEGORY_VALUES = {
    "founders_prior_startup_experience": ["none", "mixed", "successful_exit", "failed_only"],
    "technical_founder_present": ["yes", "no"],
    "founding_team_size_range": ["solo", "small_team", "medium_team", "large_team"],
    "role_clarity_score": ["low", "medium", "high"],
    "decision_authority_defined": ["yes", "no"],
    "problem_validation_level": ["assumed", "early_adopters", "prototype_tested", "interviewed_users"],
    "market_competition_awareness": ["claims_no_competition", "vague_awareness", "clear_known_competitors"],
    "target_customer_definition_clarity": ["unclear", "somewhat_clear", "very_clear"],
    "value_proposition_specificity": ["generic", "differentiated", "highly_unique"],
    "execution_plan_detail_level": ["idea_only", "basic_plan", "milestone_based"],
    "resource_availability_level": ["insufficient", "limited", "adequate"],
    "timeline_realism_score": ["over_optimistic", "moderate", "realistic"],
    "early_metrics_defined": ["yes", "no"],
}

# These strings mean that research evidence is unavailable, not a startup
# characteristic. Such rows are retained in the CSV but excluded from training.
MISSING_FEATURE_TOKENS = {
    "", "unknown", "not sure", "not available", "n/a", "na", "null", "tbd"
}
