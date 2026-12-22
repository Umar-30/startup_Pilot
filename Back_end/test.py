sample = {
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
    "early_metrics_defined": "yes",
}

# ---------- TEST: model_service.py (tested) ----------
# from model_service import predict
# print(predict(sample))

# ---------- TEST: schemas.py ----------
# from pydantic import ValidationError
# from schemas import Features

# missing = {k: v for k, v in sample.items() if k != "early_metrics_defined"}
# cases = {
#     "good data": sample,
#     "wrong value": {**sample, "role_clarity_score": "very high"},
#     "missing value": missing,
# }

# for label, data in cases.items():
#     try:
#         Features(**data)
#         print(f"{label}: ACCEPTED")
#     except ValidationError as error:
#         print(f"{label}: REJECTED ->", error.errors()[0]["loc"])



# ---------- TEST: explain_service.py ----------
from explain_service import explain

for factor in explain(sample):
    print(factor["relativeImpact"], factor["direction"], "-", factor["explanation"])