# TS Lessons

A small TypeScript learning site built with Next.js. Each lesson teaches one
concept, shows the mistake it prevents, lets you run the code in the browser,
and ends with multiple-choice practice questions.

## Run it

This project uses pnpm. The lockfile is `pnpm-lock.yaml`.

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

## Scripts

| Command                   | What it does                        |
| ------------------------- | ----------------------------------- |
| `pnpm dev`                | Start the dev server                |
| `pnpm build`              | Type-check and build for production |
| `pnpm lint`               | Run ESLint                          |
| `pnpm exec tsc --noEmit`  | Type-check only                     |

## Structure

```text
app/
  page.tsx                 # curriculum overview
  lessons/[slug]/page.tsx  # renders one lesson
  not-found.tsx            # 404
components/
  CodeBlock.tsx
  Callout.tsx              # "Watch out for" panel
  Playground.tsx           # textarea + run button
  Quiz.tsx                 # radio-based MCQ with instant feedback
content/
  lessons/*.ts             # one typed Lesson object per file
lib/
  lessons.ts               # Lesson types, registry, ordering
  playground.ts            # lazy compiler loading and sandboxed execution
```

## Lessons

Beginner:

1. Primitive types
2. Inference and annotations
3. Arrays and tuples
4. Objects and optional properties
5. Unions and narrowing
6. Functions
7. any, unknown, and never
8. Aliases and interfaces

Intermediate:

9. Generics
10. Type guards
11. keyof and indexed access
12. Utility types
13. Mapped types
14. The satisfies operator

Advanced:

15. Conditional types
16. Template literal types
17. Recursive types
18. Declaration files
19. Branded types

## Add a lesson

1. Create `content/lessons/my-lesson.ts` exporting a `Lesson` object.
2. Import it in `lib/lessons.ts` and add it to the `lessons` array.
3. Set `order` to control its position.

The `Lesson` type enforces the anatomy: `concept`, `example`, `gotchas`,
`playground`, `practice`, and `recap`. The lesson page and home list pick it up
automatically.

Practice questions are multiple choice:

```ts
{
  id: "unique-id",
  kind: "predict-type",
  prompt: "What is the type of count?",
  code: "const count = 3;",
  options: ["3", "number", "any", "unknown"],
  correctIndex: 0,
  optionFormat: "code",
  explanation: "const keeps the literal type.",
}
```

## Notes on weight

- No syntax-highlighting library and no editor framework.
- The TypeScript compiler is not bundled. It is downloaded from jsDelivr on the
  first "Run code" click and cached by the browser.
- Code runs in a disposable Web Worker with a two-second timeout, so an
  infinite loop cannot freeze the page.
- Type checking uses `lib.es2020` plus `lib.dom`, fetched once from the same
  CDN.
- "Watch out for" pairs wrap in place instead of scrolling horizontally.
- Cache Components is disabled so the site stays fully static and unknown
  lessons return a real 404.
