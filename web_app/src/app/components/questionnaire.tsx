"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Save,
  CircleHelp
} from "lucide-react";

import questions, { sections } from "@/app/config/questionnaire";
import type { Answers, AssessmentDraft } from "../../../types";
import { saveDraft } from "@/app/lib/storage"
// import { getDraft } from "@/lib/storage";

export function Questionnaire({
  initialAnswers = {},
  startupName,
  foundingDate,
  onReview
}: {
  initialAnswers?: Answers;
  startupName: string;
  foundingDate: string;
  onReview: (answers: Answers) => void;
}) {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState("");

  const currentQuestion = questions[currentIndex];

  const currentSection = sections.find(
    (section) => section.id === currentQuestion.sectionId
  );

  const completedCount = questions.filter(
    (question) => answers[question.id] !== undefined &&
      answers[question.id] !== ""
  ).length;

  const progress = Math.round(
    (completedCount / questions.length) * 100
  );

  const sectionQuestions = useMemo(
    () =>
      questions.filter(
        (question) => question.sectionId === currentQuestion.sectionId
      ),
    [currentQuestion.sectionId]
  );

  const currentSectionIndex = sections.findIndex(
    (section) => section.id === currentQuestion.sectionId
  );

  function updateAnswer(value: string | number) {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: value
    }));

    setError("");
  }

  function saveProgress() {
    const draft: AssessmentDraft = {
      id: "draft-local",
      startupName,
      foundingDate,
      answers,
      updatedAt: new Date().toISOString()
    };

    saveDraft(draft);
    alert("Your progress has been saved on this browser.");
  }

  function next() {
    const value = answers[currentQuestion.id];

    if (currentQuestion.required && (value === undefined || value === "")) {
      setError("Please select or enter an answer before continuing.");
      return;
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((index) => index + 1);
    } else {
      onReview(answers);
    }
  }

  function previous() {
    setError("");

    if (currentIndex > 0) {
      setCurrentIndex((index) => index - 1);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-900">Your progress</p>
          <span className="text-sm font-bold text-blue-700">{progress}%</span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2 text-xs text-slate-500">
          {completedCount} of {questions.length} questions answered
        </p>

        <div className="mt-7 space-y-3">
          {sections.map((section, index) => {
            const count = questions.filter(
              (question) =>
                question.sectionId === section.id &&
                answers[question.id] !== undefined &&
                answers[question.id] !== ""
            ).length;

            const total = questions.filter(
              (question) => question.sectionId === section.id
            ).length;

            const active = currentSectionIndex === index;

            return (
              <div
                key={section.id}
                className={`rounded-xl border p-3 ${
                  active
                    ? "border-blue-200 bg-blue-50"
                    : "border-transparent bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                      count === total
                        ? "bg-emerald-100 text-emerald-700"
                        : active
                        ? "bg-blue-700 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {count === total ? <Check size={14} /> : index + 1}
                  </div>

                  <p className="text-xs font-semibold text-slate-800">
                    {section.title}
                  </p>
                </div>

                <p className="mt-2 pl-9 text-[11px] text-slate-500">
                  {count}/{total} completed
                </p>
              </div>
            );
          })}
        </div>

        <button
          onClick={saveProgress}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          <Save size={15} />
          Save progress
        </button>
      </aside>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              {currentSection?.title}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Question {currentIndex + 1} of {questions.length}
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {currentQuestion.required ? "Required" : "Optional"}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-9"
          >
            <h2 className="max-w-2xl text-2xl font-bold leading-tight text-slate-900 md:text-3xl">
              {currentQuestion.title}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
              {currentQuestion.description}
            </p>

            <div className="mt-8 space-y-3">
              {currentQuestion.type === "single_choice" &&
                currentQuestion.options?.map((option) => {
                  const selected =
                    answers[currentQuestion.id] === option.value;

                  return (
                    <button
                      key={option.value}
                      onClick={() => updateAnswer(option.value)}
                      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                        selected
                          ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
                          : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-sm font-medium text-slate-800">
                        {option.label}
                      </span>

                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          selected
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {selected && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}

              {currentQuestion.type === "text" && (
                <input
                  value={String(answers[currentQuestion.id] ?? "")}
                  onChange={(event) => updateAnswer(event.target.value)}
                  className="form-input"
                  placeholder="Enter your answer"
                />
              )}

              {currentQuestion.type === "number" && (
                <input
                  type="number"
                  value={String(answers[currentQuestion.id] ?? "")}
                  onChange={(event) => updateAnswer(Number(event.target.value))}
                  className="form-input"
                  placeholder="Enter a number"
                />
              )}

              {currentQuestion.type === "long_text" && (
                <textarea
                  value={String(answers[currentQuestion.id] ?? "")}
                  onChange={(event) => updateAnswer(event.target.value)}
                  className="form-input min-h-32"
                  placeholder="Write your answer..."
                />
              )}
            </div>

            {error && (
              <p role="alert" className="mt-4 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <div className="mt-6 flex items-start gap-2 rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-800">
              <CircleHelp size={16} className="mt-0.5 shrink-0" />
              Answer based on the startup's first 12 months after founding.
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
          <button
            onClick={previous}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={17} />
            Previous
          </button>

          <button onClick={next} className="btn-primary">
            {currentIndex === questions.length - 1
              ? "Review answers"
              : "Continue"}
            <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}