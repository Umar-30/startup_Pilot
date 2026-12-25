import type {
  AssessmentDraft,
  Answers
} from "../../../types";

const KEY = "startup-outcome-assessment-draft-v1";

export function saveDraft(draft: AssessmentDraft) {
  if (typeof window !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(draft));
  }
}

export function getDraft(): AssessmentDraft | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = localStorage.getItem(KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AssessmentDraft;
  } catch {
    return null;
  }
}

export function clearDraft() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(KEY);
  }
}

export function saveAnswers(answers: Answers) {
  const draft = getDraft();

  if (draft) {
    saveDraft({
      ...draft,
      answers,
      updatedAt: new Date().toISOString()
    });
  }
}