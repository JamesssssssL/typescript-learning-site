import type { Route } from "next";
import Link from "next/link";
import { getAllLessons } from "@/lib/lessons";

const STEPS = [
  { title: "Read", body: "One concept and one mental model." },
  {
    title: "Spot",
    body: "The mistake it prevents, shown as a wrong and right pair.",
  },
  {
    title: "Practise",
    body: "Multiple-choice questions with instant feedback and a score.",
  },
];

export default function Home() {
  const lessons = getAllLessons();

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12 sm:py-16">
      <section>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          TypeScript · beginner to advanced
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Small lessons. Real syntax.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
          Read one concept, see the mistake it prevents, then answer three
          questions. Start with primitives and finish with conditional and
          branded types.
        </p>
      </section>

      <section className="mt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">
            Lessons
          </h2>
          <span className="text-xs text-muted">
            {lessons.length} lessons · beginner to advanced
          </span>
        </div>

        <ol className="mt-4 space-y-3">
          {lessons.map((lesson, index) => (
            <li key={lesson.slug}>
              <Link
                href={`/lessons/${lesson.slug}` as Route}
                className="group flex gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/60"
              >
                <span className="font-mono text-sm text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold group-hover:text-accent">
                      {lesson.title}
                    </span>
                    <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                      {lesson.level}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {lesson.summary}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="self-center text-muted group-hover:text-accent"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 grid gap-3 sm:grid-cols-3">
        {STEPS.map((step) => (
          <div
            key={step.title}
            className="rounded-xl border border-border bg-surface p-4"
          >
            <p className="text-sm font-semibold">{step.title}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{step.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
