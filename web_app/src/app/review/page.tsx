"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/src/app/components/app-shell";
import questions, { sections } from "@/src/app/config/questionnaire";
import { getDraft } from "@/src/app/lib/storage";
import type { AssessmentDraft } from "@/types";
import {
  ArrowLeft,
  ArrowRight,
  Edit3
} from "lucide-react";

export default function Review() {
  const [draft, setDraft] = useState<AssessmentDraft | null>(null);
  const router = useRouter();

  useEffect(() => {
    setDraft(getDraft());
  }, []);

  if (!draft) {
    return (
      <AppShell title="Review answers">
        <div className="surface p-8 text-center">
          <h1 className="text-xl font-bold text-navy">
            No saved assessment found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Start an assessment before reviewing answers.
          </p>
          <Link href="/assessment" className="btn-primary mt-5">
            Start assessment
          </Link>
        </div>
      </AppShell>
    );
  }

  const missing = questions.filter(
    (question) =>
      question.required &&
      (draft.answers[question.id] === undefined ||
        draft.answers[question.id] === "")
  );

  return (
    <AppShell title="Review answers">
      <div className="mb-7">
        <p className="eyebrow">FINAL REVIEW</p>
        <h1 className="mt-2 text-3xl font-bold text-navy">
          Review your answers
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Check your responses before submitting the assessment.
        </p>
      </div>

      <div className="surface p-5">
        <p className="text-xs font-semibold text-slate-500">STARTUP</p>
        <p className="mt-1 text-lg font-bold text-navy">
          {draft.startupName || "Unnamed startup"}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Founding date: {draft.foundingDate || "Not provided"}
        </p>
      </div>

      {sections.map((section) => (
        <section key={section.id} className="surface mt-5 p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-navy">{section.title}</h2>

            <Link
              href="/assessment"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-700"
            >
              <Edit3 size={13} />
              Edit answers
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {questions
              .filter((question) => question.sectionId === section.id)
              .map((question) => (
                <div key={question.id} className="py-4 first:pt-0">
                  <p className="text-sm font-semibold text-slate-800">
                    {question.title}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {question.options?.find(
                      (option) =>
                        option.value === draft.answers[question.id]
                    )?.label ||
                      draft.answers[question.id] ||
                      "Not answered"}
                  </p>
                </div>
              ))}
          </div>
        </section>
      ))}

      {missing.length > 0 && (
        <p className="mt-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
          {missing.length} required question(s) are unanswered. Return to the
          questionnaire to complete them.
        </p>
      )}

      <div className="mt-6 flex justify-between">
        <Link href="/assessment" className="btn-secondary">
          <ArrowLeft size={16} />
          Back to assessment
        </Link>

        <button
          disabled={missing.length > 0}
          onClick={() => router.push("/results/demo-001")}
          className="btn-primary disabled:opacity-40"
        >
          Submit assessment
          <ArrowRight size={16} />
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Demo mode: submission does not call a live backend or run an ML model.
      </p>
    </AppShell>
  );
}