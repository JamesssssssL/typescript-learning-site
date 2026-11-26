import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-20">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        Lesson not found
      </h1>
      <p className="mt-3 text-muted">
        That lesson does not exist yet. Head back and pick one from the list.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        Back to lessons
      </Link>
    </div>
  );
}
