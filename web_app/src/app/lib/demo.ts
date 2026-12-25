import type { PredictionResult } from "../../../types";

export const demoResult: PredictionResult = {
  id: "demo-001",
  startupName: "Northstar Labs",
  predictedOutcome: "Success",
  successProbability: 72,
  failureProbability: 28,
  assessmentDate: "21 Dec 2026",
  demo: true,

  models: [
    {
      name: "Random Forest",
      outcome: "Success",
      successProbability: 72
    },
    {
      name: "Logistic Regression",
      outcome: "Success",
      successProbability: 68
    }
  ],

  factors: [
    {
      feature: "Value proposition specificity",
      direction: "towards_success",
      relativeImpact: 22,
      explanation:
        "A clearly differentiated offering supported the model's prediction."
    },
    {
      feature: "Timeline realism",
      direction: "towards_success",
      relativeImpact: 18,
      explanation:
        "Achievable milestones aligned with the available execution capacity."
    },
    {
      feature: "Problem validation",
      direction: "towards_success",
      relativeImpact: 16,
      explanation:
        "Customer conversations and early testing provided validation signals."
    },
    {
      feature: "Resource availability",
      direction: "towards_failure",
      relativeImpact: 12,
      explanation:
        "Limited resources were a factor pulling the prediction in the opposite direction."
    }
  ]
};