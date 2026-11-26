type CodeBlockProps = {
  code: string;
  label?: string;
  className?: string;
};

export function CodeBlock({ code, label = "TypeScript", className }: CodeBlockProps) {
  return (
    <figure
      className={`overflow-hidden rounded-xl border border-border bg-surface ${className ?? ""}`}
    >
      <figcaption className="flex items-center gap-2 border-b border-border px-4 py-2 text-xs font-medium uppercase tracking-wider text-muted">
        <span className="size-2 rounded-full bg-accent" aria-hidden />
        {label}
      </figcaption>
      <pre className="overflow-x-auto p-4 text-sm leading-6">
        <code className="font-mono">{code}</code>
      </pre>
    </figure>
  );
}
