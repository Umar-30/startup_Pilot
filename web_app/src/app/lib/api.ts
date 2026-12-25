import type {
  AssessmentDraft,
  PredictionResult
} from "../../../types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

async function request<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers
    }
  });

  if (!response.ok) {
    let message = `API request failed (${response.status})`;

    try {
      const errorData = await response.json();
      message =
        typeof errorData.detail === "string"
          ? errorData.detail
          : JSON.stringify(errorData.detail) || message;
    } catch {
      // Keep default error message
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

// Existing Assessment APIs
export const assessmentApi = {
  create: (payload: AssessmentDraft) =>
    request<{ id: string }>("/assessments", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  saveDraft: (payload: AssessmentDraft) =>
    request<void>(`/assessments/${payload.id}/draft`, {
      method: "PUT",
      body: JSON.stringify(payload)
    }),

  getResult: (id: string) =>
    request<PredictionResult>(`/assessments/${id}/results`),

  getHistory: () =>
    request<AssessmentDraft[]>("/assessments")
};

// Startup Prediction API
export const predictStartup = (
  features: Record<string, string>
) =>
  request<PredictionResult>("/api/predict", {
    method: "POST",
    body: JSON.stringify({
      features: features
    })
  });