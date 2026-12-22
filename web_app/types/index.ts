export type QuestionType =
  | "single_choice"
  | "text"
  | "number"
  | "long_text";

export type QuestionOption = {
  label: string;
  value: string;
};

export type Question = {
  id: string;
  sectionId: string;
  feature: string;
  type: QuestionType;
  title: string;
  description: string;
  required: boolean;
  options?: QuestionOption[];
};

export type AnswerValue = string | number;

export type Answers = Record<string, AnswerValue>;

export type AssessmentDraft = {
  id: string;
  startupName: string;
  foundingDate: string;
  answers: Answers;
  updatedAt: string;
};

export type PredictionResult = {
  id: string;
  startupName: string;
  predictedOutcome: "Success" | "Failure";
  successProbability: number;
  failureProbability: number;
  assessmentDate: string;

  models: {
    name: string;
    outcome: "Success" | "Failure";
    successProbability: number;
  }[];

  factors: {
    feature: string;
    direction: "towards_success" | "towards_failure";
    relativeImpact: number;
    explanation: string;
  }[];

  demo: boolean;
};