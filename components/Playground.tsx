"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { runTypeScript, type RunResult } from "@/lib/playground";

type PlaygroundProps = {
  prompt: string;
  starter: string;
};

export function Playground({ prompt, starter }: PlaygroundProps) {
  const [code, setCode] = useState(starter);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleRun() {
    setStatus("loading");
    setError(null);
    setResult(null);

    try {
      const next = await runTypeScript(code);
      setResult(next);
      setStatus("done");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Something went wrong.",
      );
      setStatus("error");
    }
  }

  function handleReset() {
    setCode(starter);
    setResult(null);
    setError(null);
    setStatus("idle");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Tab") return;

    event.preventDefault();
    const target = event.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const next = `${code.slice(0, start)}  ${code.slice(end)}`;

    setCode(next);
    requestAnimationFrame(() => {
      target.selectionStart = start + 2;
      target.selectionEnd = start + 2;
    });
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <p className="text-sm leading-6 text-muted">{prompt}</p>

      <label htmlFor="playground-code" className="sr-only">
        TypeScript code
      </label>
      <textarea
        id="playground-code"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={12}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        className="mt-3 w-full resize-y rounded-lg border border-border bg-background p-3 font-mono text-sm leading-6 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
      />

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleRun}
          disabled={status === "loading"}
          className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
        >
          {status === "loading" ? "Running…" : "Run code"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          Reset
        </button>
        <span className="text-xs text-muted">
          Loads the compiler on first run. No install needed.
        </span>
      </div>

      {status === "loading" ? (
        <p className="mt-4 text-sm text-muted" aria-live="polite">
          Downloading the TypeScript compiler…
        </p>
      ) : null}

      {error ? (
        <p
          className="mt-4 rounded-lg border border-red-500/40 bg-red-50 p-3 text-sm text-red-900 dark:bg-red-500/10 dark:text-red-200"
          aria-live="polite"
        >
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="mt-4 space-y-3" aria-live="polite">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Type check
            </p>
            {result.diagnostics.length === 0 ? (
              <p className="mt-1 rounded-lg border border-green-500/40 bg-green-50 p-3 text-sm text-green-900 dark:bg-green-500/10 dark:text-green-200">
                No type errors.
              </p>
            ) : (
              <ul className="mt-1 space-y-1 rounded-lg border border-red-500/40 bg-red-50 p-3 text-red-900 dark:bg-red-500/10 dark:text-red-200">
                {result.diagnostics.map((diagnostic, index) => (
                  <li
                    key={`${index}-${diagnostic}`}
                    className="whitespace-pre-wrap font-mono text-xs leading-5"
                  >
                    {diagnostic}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Output
            </p>
            {result.timedOut ? (
              <p className="mt-1 rounded-lg border border-amber-500/40 bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                Stopped after 2 seconds. Check for an infinite loop.
              </p>
            ) : result.runtimeError ? (
              <p className="mt-1 whitespace-pre-wrap rounded-lg border border-red-500/40 bg-red-50 p-3 font-mono text-xs text-red-900 dark:bg-red-500/10 dark:text-red-200">
                {result.runtimeError}
              </p>
            ) : result.logs.length === 0 ? (
              <p className="mt-1 rounded-lg border border-border bg-background p-3 text-sm text-muted">
                No console output.
              </p>
            ) : (
              <ul className="mt-1 space-y-1 rounded-lg border border-border bg-background p-3">
                {result.logs.map((entry, index) => (
                  <li
                    key={index}
                    className={`whitespace-pre-wrap font-mono text-xs leading-5 ${
                      entry.level === "error"
                        ? "text-red-700 dark:text-red-300"
                        : entry.level === "warn"
                          ? "text-amber-700 dark:text-amber-300"
                          : "text-foreground"
                    }`}
                  >
                    {entry.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
