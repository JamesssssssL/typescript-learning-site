import type { ReactNode } from "react";

type CalloutProps = {
  title: string;
  children: ReactNode;
};

export function Callout({ title, children }: CalloutProps) {
  return (
    <aside className="rounded-xl border border-amber-300/60 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
      <p className="mb-1 text-sm font-semibold text-amber-900 dark:text-amber-200">
        {title}
      </p>
      <div className="text-sm leading-6 text-amber-950/80 dark:text-amber-100/80">
        {children}
      </div>
    </aside>
  );
}
