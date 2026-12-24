import type { Question } from "../../../types";

export const sections = [
  {
    id: "founding_team",
    title: "Founding Team & Leadership",
    short: "Team"
  },
  {
    id: "market",
    title: "Market Understanding",
    short: "Market"
  },
  {
    id: "execution",
    title: "Execution & Resources",
    short: "Execution"
  }
];

const yesNo = [
  { label: "Yes", value: "yes" },
  { label: "No", value: "no" },
  { label: "Not sure", value: "unknown" }
];

const questions: Question[] = [
  {
    id: "founders_prior_startup_experience",
    sectionId: "founding_team",
    feature: "Previous startup experience",
    type: "single_choice",
    title: "What previous startup experience did the founding team have?",
    description:
      "Think about experience gained before or during the startup's first 12 months.",
    required: true,
    options: [
      { label: "No previous startup experience", value: "none" },
      { label: "Mixed experience across founders", value: "mixed" },
      { label: "A founder had a successful exit", value: "successful_exit" },
      { label: "Previous startups did not succeed", value: "failed_only" }
    ]
  },
  {
    id: "technical_founder_present",
    sectionId: "founding_team",
    feature: "Technical founder",
    type: "single_choice",
    title: "Was a technical founder part of the founding team?",
    description:
      "Consider relevant technical knowledge or direct involvement in product development during the first year.",
    required: true,
    options: yesNo
  },
  {
    id: "founding_team_size_range",
    sectionId: "founding_team",
    feature: "Founding team size",
    type: "single_choice",
    title: "How many people were part of the founding team?",
    description: "Count founders, not all employees or contractors.",
    required: true,
    options: [
      { label: "1 founder", value: "solo" },
      { label: "2–3 founders", value: "small_team" },
      { label: "4–6 founders", value: "medium_team" },
      { label: "7 or more founders", value: "large_team" }
    ]
  },
  {
    id: "role_clarity_score",
    sectionId: "founding_team",
    feature: "Role clarity",
    type: "single_choice",
    title: "How clearly were responsibilities divided between founders?",
    description:
      "Consider whether each founder understood and owned their responsibilities.",
    required: true,
    options: [
      { label: "Not clearly defined", value: "low" },
      { label: "Partly defined", value: "medium" },
      { label: "Clearly defined and agreed", value: "high" }
    ]
  },
  {
    id: "decision_authority_defined",
    sectionId: "founding_team",
    feature: "Decision authority",
    type: "single_choice",
    title: "Was there an agreed process for making important decisions?",
    description:
      "Think about decision ownership and how disagreements were resolved.",
    required: true,
    options: yesNo
  },
  {
    id: "problem_validation_level",
    sectionId: "market",
    feature: "Problem validation",
    type: "single_choice",
    title: "How did the team validate the problem it wanted to solve?",
    description:
      "Choose the strongest validation activity completed within the startup's first 12 months.",
    required: true,
    options: [
      { label: "The problem was mainly assumed", value: "assumed" },
      { label: "Early adopters showed interest", value: "early_adopters" },
      { label: "A prototype was tested", value: "prototype_tested" },
      { label: "Potential users were interviewed", value: "interviewed_users" }
    ]
  },
  {
    id: "market_competition_awareness",
    sectionId: "market",
    feature: "Competition awareness",
    type: "single_choice",
    title: "How well did the team understand competitors and alternatives?",
    description:
      "Consider research into direct competitors and other ways customers solve the problem.",
    required: true,
    options: [
      { label: "We believed there was no competition", value: "claims_no_competition" },
      { label: "We had a general awareness", value: "vague_awareness" },
      { label: "We identified specific competitors", value: "clear_known_competitors" }
    ]
  },
  {
    id: "target_customer_definition_clarity",
    sectionId: "market",
    feature: "Target customer definition",
    type: "single_choice",
    title: "How clearly was the target customer defined?",
    description:
      "Consider customer characteristics, needs and use cases identified in the first year.",
    required: true,
    options: [
      { label: "Not clearly defined", value: "unclear" },
      { label: "Somewhat defined", value: "somewhat_clear" },
      { label: "Very clearly defined", value: "very_clear" }
    ]
  },
  {
    id: "value_proposition_specificity",
    sectionId: "market",
    feature: "Value proposition",
    type: "single_choice",
    title: "How clearly did the startup communicate its unique value?",
    description:
      "Consider the problem solved and why a customer would choose this offering over alternatives.",
    required: true,
    options: [
      { label: "A general or broad value proposition", value: "generic" },
      { label: "A differentiated offering", value: "differentiated" },
      { label: "A highly distinctive offering", value: "highly_unique" }
    ]
  },
  {
    id: "execution_plan_detail_level",
    sectionId: "execution",
    feature: "Execution plan",
    type: "single_choice",
    title: "How detailed was the startup's execution plan?",
    description:
      "Focus on planning during the first 12 months after founding.",
    required: true,
    options: [
      { label: "We mainly had an idea", value: "idea_only" },
      { label: "We had a basic plan", value: "basic_plan" },
      { label: "We had milestones and defined activities", value: "milestone_based" }
    ]
  },
  {
    id: "resource_availability_level",
    sectionId: "execution",
    feature: "Resource availability",
    type: "single_choice",
    title: "Were the resources needed to execute the plan available?",
    description:
      "Consider funding, people, skills, technology and operational resources.",
    required: true,
    options: [
      { label: "Insufficient resources", value: "insufficient" },
      { label: "Some resources, but limited", value: "limited" },
      { label: "Adequate resources", value: "adequate" }
    ]
  },
  {
    id: "timeline_realism_score",
    sectionId: "execution",
    feature: "Timeline realism",
    type: "single_choice",
    title: "How realistic were the startup's timelines and milestones?",
    description:
      "Consider whether deadlines reflected available resources and potential delays.",
    required: true,
    options: [
      { label: "Overly optimistic", value: "over_optimistic" },
      { label: "Moderately realistic", value: "moderate" },
      { label: "Realistic and achievable", value: "realistic" }
    ]
  },
  {
    id: "early_metrics_defined",
    sectionId: "execution",
    feature: "Early metrics",
    type: "single_choice",
    title: "Did the startup define measurable performance indicators?",
    description:
      "Consider whether the team tracked meaningful progress during the first 12 months.",
    required: true,
    options: yesNo
  }
];

export default questions;