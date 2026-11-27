import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout } from "@/components/Callout";
import { CodeBlock } from "@/components/CodeBlock";
import { Playground } from "@/components/Playground";
import { Quiz } from "@/components/Quiz";
import {
  getAllLessons,
  getLesson,
  getLessonPosition,
  getNextLesson,
} from "@/lib/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLessons().map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata(
  props: PageProps<"/lessons/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const lesson = getLesson(slug);

  if (!lesson) {
    return { title: "Lesson not found" };
  }

  return { title: lesson.title, description: lesson.summary };
}

export default async function LessonPage(props: PageProps<"/lessons/[slug]">) {
  const { slug } = await props.params;
  const lesson = getLesson(slug);

  if (!lesson) {
    notFound();
  }

  const total = getAllLessons().length;
  const position = getLessonPosition(lesson.slug);
  const next = getNextLesson(lesson.slug);

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12">
      <Link
        href="/"
        className="text-sm text-muted transition-colors hover:text-foreground"
      >
        ← All lessons
      </Link>

      <header className="mt-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Lesson {position} of {total} · {lesson.level}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-3 text-lg leading-8 text-muted">{lesson.summary}</p>
      </header>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Concept</h2>
        <div className="mt-3 space-y-3 leading-7">
          {lesson.concept.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Example</h2>
        <CodeBlock code={lesson.example.code} className="mt-3" />
        <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
          {lesson.example.notes.map((note) => (
            <li key={note} className="flex gap-2">
              <span aria-hidden className="text-accent">
                •
              </span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          Watch out for
        </h2>
        <div className="mt-4 space-y-4">
          {lesson.gotchas.map((gotcha) => (
            <Callout key={gotcha.title} title={gotcha.title}>
              <p>{gotcha.explanation}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="flex min-w-0 flex-col">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-red-800 dark:text-red-300">
                    <span aria-hidden>✗</span>
                    Wrong
                  </p>
                  <pre className="mt-1 flex-1 whitespace-pre-wrap break-words [overflow-wrap:anywhere] rounded-lg border border-red-300/60 bg-red-50 p-3 font-mono text-xs leading-5 text-red-900 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200">
                    {gotcha.wrong}
                  </pre>
                </div>
                <div className="flex min-w-0 flex-col">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-green-800 dark:text-green-300">
                    <span aria-hidden>✓</span>
                    Right
                  </p>
                  <pre className="mt-1 flex-1 whitespace-pre-wrap break-words [overflow-wrap:anywhere] rounded-lg border border-green-300/60 bg-green-50 p-3 font-mono text-xs leading-5 text-green-900 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-200">
                    {gotcha.right}
                  </pre>
                </div>
              </div>
            </Callout>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Try it</h2>
        <p className="mt-1 text-sm text-muted">
          Edit the code, run it, and read the compiler output. It runs in your
          browser.
        </p>
        <div className="mt-4">
          <Playground
            prompt={lesson.playground.prompt}
            starter={lesson.playground.code}
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Practice</h2>
        <div className="mt-4">
          <Quiz questions={lesson.practice} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Recap</h2>
        <ul className="mt-3 space-y-2 text-sm leading-6">
          {lesson.recap.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="text-accent">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <nav className="mt-12 border-t border-border pt-6">
        {next ? (
          <Link
            href={`/lessons/${next.slug}` as Route}
            className="group flex items-center justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/60"
          >
            <span>
              <span className="block text-xs uppercase tracking-widest text-muted">
                Next lesson
              </span>
              <span className="mt-1 block font-semibold group-hover:text-accent">
                {next.title}
              </span>
            </span>
            <span
              aria-hidden
              className="text-muted group-hover:text-accent"
            >
              →
            </span>
          </Link>
        ) : (
          <p className="text-sm text-muted">
            That is the end of the track. Revisit a lesson or try the playground
            in an earlier one.
          </p>
        )}
      </nav>
    </article>
  );
}
