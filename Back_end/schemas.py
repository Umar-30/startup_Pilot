from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator

YN = Literal["Yes", "No"]
YNN = Literal["Yes", "No", "Not sure"]
YPNN = Literal["Yes", "Partially", "No", "Not sure"]


class Features(BaseModel):
    """The 13 values the models accept."""
    model_config = ConfigDict(extra="forbid")

    founders_prior_startup_experience: Literal["none", "mixed", "successful_exit", "failed_only"]
    technical_founder_present: Literal["yes", "no"]
    founding_team_size_range: Literal["solo", "small_team", "medium_team", "large_team"]
    role_clarity_score: Literal["low", "medium", "high"]
    decision_authority_defined: Literal["yes", "no"]
    problem_validation_level: Literal["assumed", "early_adopters", "prototype_tested", "interviewed_users"]
    market_competition_awareness: Literal["claims_no_competition", "vague_awareness", "clear_known_competitors"]
    target_customer_definition_clarity: Literal["unclear", "somewhat_clear", "very_clear"]
    value_proposition_specificity: Literal["generic", "differentiated", "highly_unique"]
    execution_plan_detail_level: Literal["idea_only", "basic_plan", "milestone_based"]
    resource_availability_level: Literal["insufficient", "limited", "adequate"]
    timeline_realism_score: Literal["over_optimistic", "moderate", "realistic"]
    early_metrics_defined: Literal["yes", "no"]


class Answers(BaseModel):
    """Raw answers, exactly as the website shows them."""
    model_config = ConfigDict(extra="forbid")

    # Team
    previous_startup: YNN
    previous_outcome: Optional[Literal[
        "At least one achieved a successful exit.",
        "All previous startups failed or closed.",
        "Some achieved successful exits while others failed.",
        "Their outcomes are not known.",
    ]] = None
    previous_management: YNN
    technical_knowledge: YNN
    technical_involvement: Literal["Yes", "No", "Not applicable"]
    founder_count: int = Field(ge=1)
    responsibilities: Literal[
        "Yes, everyone had clearly defined responsibilities.",
        "Some responsibilities were defined.",
        "No, responsibilities were mostly unclear.",
    ]
    activity_ownership: Literal[
        "Yes, responsibilities were clear.",
        "Some activities had clear ownership.",
        "No, responsibilities were not clearly assigned.",
    ]
    responsibilities_agreed: Literal["Yes", "Partially", "No"]
    decision_process: YNN
    decision_authority: YNN
    decision_disagreements: YNN

    # Market
    problem_identification: Literal[
        "We believed the problem existed but had not checked it with customers.",
        "We discussed it with potential customers.",
        "We had people willing to try an early solution.",
        "We tested an actual prototype with users.",
    ]
    customer_communication: YNN
    prototype_test: YNN
    competitor_research: YNN
    competitor_identification: Literal[
        "Yes, we identified specific competitors.",
        "We knew similar solutions existed but could not identify them clearly.",
        "We believed there were no competitors.",
    ]
    competitor_comparison: YPNN
    customer_group: YPNN
    customer_characteristics: Literal["Yes, clearly.", "To some extent.", "No.", "Not sure."]
    customer_needs: Literal["Yes, clearly.", "Partially.", "No.", "Not sure."]
    problem_solution: YPNN
    product_difference: Literal[
        "Nothing specific; it offered a generally similar solution.",
        "It offered some identifiable advantages.",
        "It offered a highly distinctive solution or approach.",
    ]
    customer_choice: Literal[
        "No clear reason.",
        "We had one or more identifiable advantages.",
        "We had a clearly distinctive value that was difficult to find elsewhere.",
    ]

    # Execution
    execution_plan: Literal[
        "We mainly had an idea without a concrete plan.",
        "We had a basic plan of activities.",
        "We had a structured plan with specific milestones.",
    ]
    planned_activities: YPNN
    milestones: YNN
    financial_resources: YPNN
    people_skills: YPNN
    operational_resources: YPNN
    activity_timelines: YPNN
    deadline_resources: YPNN
    risk_planning: YNN
    milestone_achievable: YPNN
    measurable_targets: YNN
    performance_monitoring: YNN
    monitored_indicators: list[Literal[
        "Customer acquisition", "Revenue or sales", "Customer retention", "Product usage",
        "Customer satisfaction", "Operational performance", "Other", "None",
    ]] = Field(min_length=1)

    @model_validator(mode="after")
    def check_previous_outcome(self):
        if self.previous_startup == "Yes" and self.previous_outcome is None:
            raise ValueError("previous_outcome is required when previous_startup is Yes")
        return self


class Startup(BaseModel):
    startupName: str = Field(min_length=1)
    foundingDate: str


class AssessmentRequest(BaseModel):
    questionnaireVersion: str
    startup: Startup
    answers: Answers


class ModelResult(BaseModel):
    name: str
    outcome: Literal["Success", "Failure"]
    successProbability: float


class Factor(BaseModel):
    feature: str
    direction: Literal["towards_success", "towards_failure", "neutral"]
    relativeImpact: float
    explanation: str


class PredictionResponse(BaseModel):
    id: str
    startupName: str
    predictedOutcome: Literal["Success", "Failure"]
    successProbability: float
    failureProbability: float
    assessmentDate: str
    models: list[ModelResult]
    factors: list[Factor]
    demo: bool = False