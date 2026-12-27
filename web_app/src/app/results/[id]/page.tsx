"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/app/components/app-shell";
import {
  ArrowLeft,
  Info,
  Loader2,
  AlertCircle,
} from "lucide-react";

type Factor = {
  feature?: string;
  contribution?: number;
  relative_impact_percent?: number;
  relativeImpact?: number;
  direction?: string;
  explanation?: string;
  description?: string;
};

type ModelResult = {
  name: string;
  outcome: string;
  successProbability: number;
  failureProbability: number;
};

type AssessmentData = {
  id: string;
  startupName: string;
  foundingDate: string;
  assessmentDate: string;
  features: Record<string, unknown>;
  result: Record<string, any>;
};

function formatPercent(value: any): number {
  const number = Number(value);

  if (!Number.isFinite(number)) return 0;

  return Math.round(number <= 1 ? number * 100 : number);
}

function findModel(
  result: Record<string, any>,
  modelName: string
): any {
  const normalizedName = modelName.toLowerCase();

  const possibleContainers = [
    result,
    result.predictions,
    result.models,
  ];

  for (const container of possibleContainers) {
    if (!container) continue;

    if (Array.isArray(container)) {
      const match = container.find((item: any) =>
        String(item.name ?? item.model ?? "")
          .toLowerCase()
          .includes(normalizedName)
      );

      if (match) return match;
    } else {
      const match =
        container[modelName] ??
        container[normalizedName] ??
        container[
          modelName === "random_forest"
            ? "randomForest"
            : "logisticRegression"
        ];

      if (match) return match;
    }
  }

  return {};
}

function getProbability(
  model: any,
  type: "success" | "failure"
): number {
  const directValue =
    model?.[`${type}_probability`] ??
    model?.[`${type}Probability`];

  if (directValue !== undefined) {
    return formatPercent(directValue);
  }

  const probabilities =
    model?.probabilities ??
    model?.probability ??
    {};

  const value =
    probabilities[type] ??
    probabilities[type.charAt(0).toUpperCase() + type.slice(1)] ??
    probabilities[type === "success" ? "Success" : "Failure"];

  return formatPercent(value);
}

function getFactors(result: Record<string, any>): Factor[] {
  const possibleFactors = [
    result.factors,
    result.shap_factors,
    result.shap_explanation,
    result.explanations?.factors,
    result.explanations?.random_forest,
    result.random_forest?.factors,
    result.random_forest?.explanations,
    result.predictions?.random_forest?.factors,
  ];

  for (const factors of possibleFactors) {
    if (Array.isArray(factors)) return factors;
    if (Array.isArray(factors?.factors)) return factors.factors;
  }

  return [];
}

function getModels(
  result: Record<string, any>
): ModelResult[] {
  const definitions = [
    {
      key: "random_forest",
      name: "Random Forest",
    },
    {
      key: "logistic_regression",
      name: "Logistic Regression",
    },
  ];

  return definitions.map(({ key, name }) => {
    const model = findModel(result, key);

    const outcome =
      model.prediction ??
      model.predicted_outcome ??
      model.predictedOutcome ??
      model.outcome ??
      "Unavailable";

    return {
      name,
      outcome: String(outcome),
      successProbability: getProbability(model, "success"),
      failureProbability: getProbability(model, "failure"),
    };
  });
}

function humanizeFeature(feature: string): string {
  return feature
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function ResultContent() {
  const params = useParams<{ id: string }>();

  const id = params.id;

  const [assessment, setAssessment] =
    useState<AssessmentData | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(
        `startuppilot-result-${id}`
      );

      // DEBUG: Inspect the data retrieved by Results page
      console.log("RESULT PAGE ASSESSMENT ID:", id);
      console.log("SAVED RESULT FROM LOCAL STORAGE:", savedData);

      if (savedData) {
        const parsedDebugData = JSON.parse(savedData);

        console.log(
          "RESULT PAGE FEATURES:",
          parsedDebugData.features
        );

        console.log(
          "RESULT PAGE API RESPONSE:",
          parsedDebugData.result
        );

        console.log(
          "RESULT PAGE BACKEND TIMESTAMP:",
          parsedDebugData.result?.debug_timestamp
        );
      }

      if (!savedData) {
        setError(
          "This assessment could not be found. Please generate a new prediction."
        );
        return;
      }

      const parsedData = JSON.parse(savedData);

      if (!parsedData.result) {
        setError("The prediction data is missing from this assessment.");
        return;
      }

      setAssessment(parsedData);
    } catch {
      setError("Unable to load this assessment report.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <AppShell title="Prediction insights">
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
            <p className="mt-3 text-sm text-slate-500">
              Loading your prediction...
            </p>
          </div>
        </div>
      </AppShell>
    );
  }

  if (error || !assessment) {
    return (
      <AppShell title="Prediction insights">
        <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-red-500" />

          <h2 className="mt-3 text-lg font-bold text-red-900">
            Assessment unavailable
          </h2>

          <p className="mt-2 text-sm text-red-700">
            {error}
          </p>

          <Link
            href="/dashboard"
            className="btn-secondary mt-5 inline-flex"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </Link>
        </div>
      </AppShell>
    );
  }

  const result = assessment.result;

  const models = getModels(result);
  const factors = getFactors(result);

  const primaryModel = findModel(result, "random_forest");

  const predictedOutcome =
    primaryModel.prediction ??
    primaryModel.predicted_outcome ??
    primaryModel.predictedOutcome ??
    primaryModel.outcome ??
    result.predicted_outcome ??
    result.predictedOutcome ??
    "Unavailable";

  const successProbability = getProbability(
    primaryModel,
    "success"
  );

  const failureProbability = getProbability(
    primaryModel,
    "failure"
  );

  return (
    <AppShell title="Prediction insights">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">
            ASSESSMENT REPORT · {id}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-navy">
            Prediction insights
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {assessment.startupName} ·{" "}
            {assessment.assessmentDate
              ? new Date(
                  assessment.assessmentDate
                ).toLocaleDateString()
              : "Date unavailable"}
          </p>
        </div>

        <Link href="/dashboard" className="btn-secondary">
          <ArrowLeft size={16} />
          Dashboard
        </Link>
      </div>

      {/* Information */}
      <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <Info className="mr-2 inline" size={16} />
        This report displays the prediction generated by your trained ML models.
      </div>

      {/* Main prediction */}
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <section className="surface p-6">
          <p className="eyebrow">
            RANDOM FOREST · MODEL ESTIMATE
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="text-2xl font-bold text-navy">
                {predictedOutcome}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Predicted startup outcome
              </p>

              <p className="mt-5 text-4xl font-bold text-blue-700">
                {successProbability}%
              </p>

              <p className="text-xs text-slate-500">
                Success probability
              </p>
            </div>

            <div
              className="relative grid h-36 w-36 place-items-center rounded-full"
              style={{
                background: `conic-gradient(#2563EB ${successProbability}%, #E2E8F0 0)`,
              }}
            >
              <div className="grid h-28 w-28 place-items-center rounded-full bg-white">
                <div className="text-center">
                  <p className="text-2xl font-bold text-navy">
                    {successProbability}%
                  </p>

                  <p className="text-[10px] text-slate-400">
                    SUCCESS
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs text-blue-700">
                Success probability
              </p>

              <p className="mt-1 text-xl font-bold text-blue-900">
                {successProbability}%
              </p>
            </div>

            <div className="rounded-xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">
                Failure probability
              </p>

              <p className="mt-1 text-xl font-bold text-slate-800">
                {failureProbability}%
              </p>
            </div>
          </div>
        </section>

        {/* Model comparison */}
        <section className="surface p-6">
          <p className="eyebrow">
            MODEL COMPARISON
          </p>

          <h2 className="mt-2 text-lg font-bold text-navy">
            Prediction models
          </h2>

          {models.map((model) => (
            <div
              key={model.name}
              className="mt-5 rounded-xl border border-slate-200 p-4"
            >
              <div className="flex justify-between gap-3">
                <span className="text-sm font-semibold text-slate-800">
                  {model.name}
                </span>

                <span className="text-xs font-bold text-emerald-700">
                  {model.outcome}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span>Success probability</span>

                <b className="text-slate-800">
                  {model.successProbability}%
                </b>
              </div>

              <div className="mt-2 h-2 rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{
                    width: `${model.successProbability}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* Explainable AI */}
      <section className="surface mt-6 p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">
              EXPLAINABLE AI
            </p>

            <h2 className="mt-2 text-xl font-bold text-navy">
              Factors influencing this prediction
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Feature contributions provided by the prediction API.
            </p>
          </div>

          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
            SHAP explanation
          </span>
        </div>

        {factors.length === 0 ? (
          <p className="mt-6 rounded-xl bg-slate-50 p-5 text-sm text-slate-500">
            No feature explanations were included in this API response.
          </p>
        ) : (
          <div className="mt-6 space-y-5">
            {factors.map((factor, index) => {
              const impact =
                factor.relative_impact_percent ??
                factor.relativeImpact ??
                0;

              const direction =
                factor.direction ?? "";

              const towardsSuccess =
                direction === "towards_success";

              const featureName = humanizeFeature(
                factor.feature ?? `Feature ${index + 1}`
              );

              return (
                <div key={`${factor.feature}-${index}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {featureName}
                      </p>

                      <p
                        className={`mt-1 text-xs font-semibold ${
                          towardsSuccess
                            ? "text-emerald-700"
                            : "text-rose-700"
                        }`}
                      >
                        {towardsSuccess
                          ? "Towards success"
                          : direction === "towards_failure"
                            ? "Towards failure"
                            : "Contribution"}
                      </p>
                    </div>

                    <span className="text-sm font-bold text-navy">
                      {Number(impact).toFixed(1)}%
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        towardsSuccess
                          ? "bg-emerald-500"
                          : "bg-rose-400"
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, Number(impact))
                        )}%`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {factor.explanation ??
                      factor.description ??
                      (factor.contribution !== undefined
                        ? `Model contribution: ${factor.contribution}`
                        : "Feature contribution supplied by the model.")}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <p className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500">
          Relative impact is not a percentage-point change in success
          probability. Interpret feature contributions according to
          the explanation returned by the backend.
        </p>
      </section>
    </AppShell>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          Loading prediction...
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}