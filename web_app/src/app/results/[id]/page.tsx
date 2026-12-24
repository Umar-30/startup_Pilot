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
  name: string;
  contribution: number;
  relative_impact_percent: number;
  direction: string;
};

type ModelResult = {
  prediction: string;
  probabilities: {
    success: number;
    failure: number;
  };
  contribution_type: string;
  factors: Factor[];
};

type AssessmentData = {
  id: string;
  startupName: string;
  foundingDate: string;
  assessmentDate: string;
  result: {
    success: boolean;
    random_forest: ModelResult;
    logistic_regression: ModelResult;
  };
};

function toPercent(value: number) {
  return Number((value * 100).toFixed(2));
}

function formatFeatureName(name: string) {
  return name
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function ModelCard({
  title,
  model,
}: {
  title: string;
  model: ModelResult;
}) {
  const success = toPercent(model.probabilities.success);
  const failure = toPercent(model.probabilities.failure);
  const predictedSuccess = model.prediction.toLowerCase() === "success";

  return (
    <section className="surface p-6">
      <p className="eyebrow">MODEL PREDICTION</p>

      <h2 className="mt-2 text-lg font-bold text-navy">
        {title}
      </h2>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm text-slate-500">
          Predicted outcome
        </span>

        <span
          className={`rounded-lg px-3 py-1.5 text-xs font-bold ${predictedSuccess
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
            }`}
        >
          {model.prediction}
        </span>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Success probability</span>
            <strong className="text-blue-700">{success}%</strong>
          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${Math.min(100, Math.max(0, success))}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Failure probability</span>
            <strong className="text-rose-700">{failure}%</strong>
          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-rose-400"
              style={{ width: `${Math.min(100, Math.max(0, failure))}%` }}
            />
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs text-slate-400">
        Explanation method:{" "}
        {model.contribution_type === "shap_value"
          ? "SHAP values"
          : "Logistic regression log-odds contributions"}
      </p>
    </section>
  );
}

function FactorList({
  title,
  model,
}: {
  title: string;
  model: ModelResult;
}) {
  const factors = [...model.factors].sort(
    (a, b) =>
      b.relative_impact_percent - a.relative_impact_percent
  );

  return (
    <section className="surface mt-6 p-6">
      <div>
        <p className="eyebrow">EXPLAINABLE AI</p>

        <h2 className="mt-2 text-xl font-bold text-navy">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Factors influencing this model's prediction, ranked by
          relative contribution.
        </p>
      </div>

      <div className="mt-6 space-y-6">
        {factors.map((factor) => {
          const impact = Math.min(
            100,
            Math.max(0, factor.relative_impact_percent)
          );

          const towardsSuccess =
            factor.direction === "towards_success";

          return (
            <div key={factor.name}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {formatFeatureName(factor.name)}
                  </p>

                  <p
                    className={`mt-1 text-xs font-semibold ${towardsSuccess
                        ? "text-emerald-700"
                        : "text-rose-700"
                      }`}
                  >
                    {towardsSuccess
                      ? "Towards success"
                      : factor.direction === "towards_failure"
                        ? "Towards failure"
                        : "Neutral"}
                  </p>
                </div>

                <span className="text-sm font-bold text-navy">
                  {factor.relative_impact_percent.toFixed(2)}%
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${towardsSuccess
                      ? "bg-emerald-500"
                      : "bg-rose-400"
                    }`}
                  style={{ width: `${impact}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Contribution value:{" "}
                {factor.contribution.toFixed(5)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500">
        Relative impact represents the factor's share of the model's
        absolute contributions. It is not a percentage-point change
        in success probability. The contribution value and direction
        describe the model explanation.
      </div>
    </section>
  );
}
function ResultPageContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [assessment, setAssessment] =
    useState<AssessmentData | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(
        `startuppilot-result-${id}`
      );

      if (!saved) {
        setAssessment(null);
        return;
      }

      const parsed = JSON.parse(saved) as AssessmentData;

      if (
        !parsed.result?.random_forest ||
        !parsed.result?.logistic_regression
      ) {
        setAssessment(null);
        return;
      }

      setAssessment(parsed);
    } catch (error) {
      console.error("Unable to load assessment result:", error);
      setAssessment(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <AppShell title="Prediction insights">
        <div className="surface flex min-h-64 flex-col items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="mt-4 text-sm text-slate-500">
            Loading your prediction report...
          </p>
        </div>
      </AppShell>
    );
  }

  if (!assessment) {
    return (
      <AppShell title="Prediction insights">
        <div className="surface mx-auto max-w-2xl p-8 text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-rose-500" />

          <h1 className="mt-4 text-xl font-bold text-navy">
            Assessment result not found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            This report could not be loaded from this browser.
            Please complete a new assessment to generate a report.
          </p>

          <Link
            href="/assessment"
            className="btn-primary mt-6 inline-flex"
          >
            Start a new assessment
          </Link>
        </div>
      </AppShell>
    );
  }

  const rf = assessment.result.random_forest;
  const lr = assessment.result.logistic_regression;

  const rfSuccess = toPercent(rf.probabilities.success);
  const rfFailure = toPercent(rf.probabilities.failure);

  return (
    <AppShell title="Prediction insights">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">
            ASSESSMENT REPORT · {assessment.id}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-navy">
            Prediction insights
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {assessment.startupName} ·{" "}
            {formatDate(assessment.assessmentDate)}
          </p>
        </div>

        <Link href="/dashboard" className="btn-secondary">
          <ArrowLeft size={16} />
          Dashboard
        </Link>
      </div>

      <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <Info className="mr-2 inline" size={16} />
        These predictions were generated by your trained machine
        learning models through the FastAPI backend.
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <section className="surface p-6">
          <p className="eyebrow">RANDOM FOREST ESTIMATE</p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="text-2xl font-bold text-navy">
                {rf.prediction}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Model predicted outcome
              </p>

              <p className="mt-5 text-4xl font-bold text-blue-700">
                {rfSuccess}%
              </p>

              <p className="text-xs text-slate-500">
                Success probability
              </p>
            </div>

            <div
              className="relative grid h-36 w-36 place-items-center rounded-full"
              style={{
                background: `conic-gradient(#2563EB ${rfSuccess}%, #E2E8F0 0)`,
              }}
            >
              <div className="grid h-28 w-28 place-items-center rounded-full bg-white">
                <div className="text-center">
                  <p className="text-2xl font-bold text-navy">
                    {rfSuccess}%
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
                {rfSuccess}%
              </p>
            </div>

            <div className="rounded-xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">
                Failure probability
              </p>
              <p className="mt-1 text-xl font-bold text-slate-800">
                {rfFailure}%
              </p>
            </div>
          </div>
        </section>

        <ModelCard
          title="Logistic Regression"
          model={lr}
        />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <FactorList
          title="Random Forest · SHAP explanation"
          model={rf}
        />

        <FactorList
          title="Logistic Regression · Explanation"
          model={lr}
        />
      </div>
    </AppShell>
  );
}
export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-slate-500">Loading assessment results...</p>
        </div>
      }
    >
      <ResultPageContent />
    </Suspense>
  );
}