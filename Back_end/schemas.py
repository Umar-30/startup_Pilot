from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field, model_validator


class PredictionRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    features: dict[str, str]


class Answers(BaseModel):
    """Raw website questionnaire answers; mapping to model features is separate."""
    model_config = ConfigDict(extra="forbid")

    previous_startup: Literal["Yes", "No", "Not sure"]
    previous_outcome: Optional[Literal[
        "At least one achieved a successful exit.",
        "All previous startups failed or closed.",
        "Some achieved successful exits while others failed.",
        "Their outcomes are not known.",
    ]] = None
    previous_management: Literal["Yes", "No", "Not sure"]
    technical_knowledge: Literal["Yes", "No", "Not sure"]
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
    decision_process: Literal["Yes", "No", "Not sure"]
    decision_authority: Literal["Yes", "No", "Not sure"]
    decision_disagreements: Literal["Yes", "No", "Not sure"]
    problem_identification: Literal[
        "We believed the problem existed but had not checked it with customers.",
        "We discussed it with potential customers.",
        "We had people willing to try an early solution.",
        "We tested an actual prototype with users.",
    ]
    customer_communication: Literal["Yes", "No", "Not sure"]
    prototype_test: Literal["Yes", "No", "Not sure"]
    competitor_research: Literal["Yes", "No", "Not sure"]
    competitor_identification: Literal[
        "Yes, we identified specific competitors.",
        "We knew similar solutions existed but could not identify them clearly.",
        "We believed there were no competitors.",
    ]
    competitor_comparison: Literal["Yes", "Partially", "No", "Not sure"]
    customer_group: Literal["Yes", "Partially", "No", "Not sure"]
    customer_characteristics: Literal["Yes, clearly.", "To some extent.", "No.", "Not sure."]
    customer_needs: Literal["Yes, clearly.", "Partially.", "No.", "Not sure."]
    problem_solution: Literal["Yes", "Partially", "No", "Not sure"]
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
    execution_plan: Literal[
        "We mainly had an idea without a concrete plan.",
        "We had a basic plan of activities.",
        "We had a structured plan with specific milestones.",
    ]
    planned_activities: Literal["Yes", "Partially", "No", "Not sure"]
    milestones: Literal["Yes", "No", "Not sure"]
    financial_resources: Literal["Yes", "Partially", "No", "Not sure"]
    people_skills: Literal["Yes", "Partially", "No", "Not sure"]
    operational_resources: Literal["Yes", "Partially", "No", "Not sure"]
    activity_timelines: Literal["Yes", "Partially", "No", "Not sure"]
    deadline_resources: Literal["Yes", "Partially", "No", "Not sure"]
    risk_planning: Literal["Yes", "No", "Not sure"]
    milestone_achievable: Literal["Yes", "Partially", "No", "Not sure"]
    measurable_targets: Literal["Yes", "No", "Not sure"]
    performance_monitoring: Literal["Yes", "No", "Not sure"]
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
