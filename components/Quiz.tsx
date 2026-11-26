"use client";

import { useState } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import type { PracticeQuestion } from "@/lib/lessons";

const KIND_LABEL: Record<PracticeQuestion["kind"], string> = {
  "predict-type": "Predict the type",
  "spot-error": "Spot the error",
  fix: "Fix it",
  "write-type": "Write the type",
  choose: "Choose the tool",
  boundary: "Next.js boundary",
};

const OPTION_STYLES = {
  idle: "border-border hover:border-accent/60",
  correct:
    "border-green-500/60 bg-green-50 dark:border-green-500/40 dark:bg-green-500/10",
  wrong:
    "border-red-500/60 bg-red-50 dark:border-red-500/40 dark:bg-red-500/10",
} as const;

type QuizProps = {
  questions: PracticeQuestion[];
};

export function Quiz({ questions }: QuizProps) {
  const [answers, setAnswers] = useState<Partial<Record<string, number>>>({});

  const answered = questions.filter(
    (question) => answers[question.id] !== undefined,
  ).length;
  const correct = questions.filter(
    (question) => answers[question.id] === question.correctIndex,
  ).length;
  const complete = answered === questions.length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted" aria-live="polite">
          {answered === 0
            ? "Pick an answer to get instant feedback."
            : `${answered} of ${questions.length} answered · ${correct} correct`}
        </p>
        {answered > 0 ? (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="text-sm font-medium text-accent hover:underline"
          >
            Reset
          </button>
        ) : null}
      </div>

      {complete && correct === questions.length ? (
        <p className="mt-3 rounded-lg border border-green-500/40 bg-green-50 p-3 text-sm text-green-900 dark:bg-green-500/10 dark:text-green-200">
          All correct. Move on to the next lesson.
        </p>
      ) : null}

      <ol className="mt-4 space-y-4">
        {questions.map((question, questionIndex) => {
          const selectedIndex = answers[question.id];
          const answeredThis = selectedIndex !== undefined;
          const isCorrect = selectedIndex === question.correctIndex;
          const selectedOption =
            selectedIndex === undefined
              ? undefined
              : question.options[selectedIndex];
          const selectedReason = selectedOption
            ? question.whyWrong?.find((item) => item.option === selectedOption)
            : undefined;

          return (
            <li
              key={question.id}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                  {KIND_LABEL[question.kind]}
                </span>
                <span className="text-xs text-muted">
                  Question {questionIndex + 1}
                </span>
              </div>

              <p id={`${question.id}-prompt`} className="font-medium">
                {question.prompt}
              </p>

              {question.code ? (
                <CodeBlock code={question.code} className="mt-3" />
              ) : null}

              <fieldset
                className="mt-3 space-y-1.5"
                aria-describedby={`${question.id}-prompt`}
              >
                <legend className="sr-only">{question.prompt}</legend>
                {question.options.map((option, optionIndex) => {
                  const selected = selectedIndex === optionIndex;
                  const showCorrect =
                    answeredThis && optionIndex === question.correctIndex;
                  const state = showCorrect
                    ? "correct"
                    : selected
                      ? "wrong"
                      : "idle";

                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors ${OPTION_STYLES[state]}`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        checked={selected}
                        onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                        className="mt-0.5 size-4 shrink-0 accent-accent"
                      />
                      <span
                        className={
                          question.optionFormat === "code"
                            ? "whitespace-pre-wrap font-mono text-xs leading-5"
                            : "leading-6"
                        }
                      >
                        {option}
                      </span>
                    </label>
                  );
                })}
              </fieldset>

              {answeredThis ? (
                <div
                  aria-live="polite"
                  className="mt-3 rounded-lg border border-border bg-background p-3 text-sm"
                >
                  <p
                    className={`font-medium ${
                      isCorrect
                        ? "text-green-700 dark:text-green-300"
                        : "text-red-700 dark:text-red-300"
                    }`}
                  >
                    {isCorrect ? "Correct." : "Not quite."}
                  </p>
                  {!isCorrect ? (
                    <p className="mt-1 text-muted">
                      Correct answer:{" "}
                      <span className="font-mono text-xs text-foreground">
                        {question.options[question.correctIndex]}
                      </span>
                    </p>
                  ) : null}
                  <p className="mt-1 leading-6 text-muted">
                    {question.explanation}
                  </p>
                  {selectedReason ? (
                    <p className="mt-1 leading-6 text-muted">
                      <span className="font-medium text-foreground">
                        Your answer:
                      </span>{" "}
                      {selectedReason.reason}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
