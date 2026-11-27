import type { Lesson } from "@/lib/lessons";

export const satisfiesOperator: Lesson = {
  slug: "satisfies",
  title: "The satisfies operator",
  summary: "Check a value against a type without throwing away its precise type.",
  level: "intermediate",
  order: 14,
  concept: [
    "A type annotation replaces the inferred type. satisfies checks the value against a type and keeps the inference, so typos fail while literal types survive.",
    "Annotate when you want the variable to be exactly the declared type. Use satisfies when the value should be validated but you still want its narrow, inferred type.",
    "Combine it with as const for config objects: as const keeps literals readonly and precise, satisfies proves the shape is valid.",
  ],
  example: {
    code: `type Theme = "light" | "dark";

const config = {
  theme: "dark",
  pageSize: 20,
} as const satisfies { theme: Theme; pageSize: number };

config.theme;    // "dark", not Theme
config.pageSize; // 20, not number`,
    notes: [
      "satisfies reports errors at the value, just like an annotation.",
      "The variable keeps the type TypeScript inferred, including literals.",
      "as const alone validates nothing; satisfies alone does not freeze values.",
    ],
  },
  gotchas: [
    {
      title: "An annotation widens the value",
      wrong: `const config: { theme: "light" | "dark" } = { theme: "dark" };
config.theme; // "light" | "dark"`,
      right: `const config = { theme: "dark" } satisfies { theme: "light" | "dark" };
config.theme; // "dark"`,
      explanation:
        "The annotation becomes the variable's type. satisfies checks the literal and leaves the narrower type in place.",
    },
    {
      title: "as const does not check a contract",
      wrong: `const config = { theme: "drak" } as const; // typo compiles`,
      right: `const config = { theme: "drak" } as const satisfies { theme: "light" | "dark" };
// error: "drak" is not assignable`,
      explanation:
        "as const only makes the type readonly and literal. Add satisfies to compare that type with the contract.",
    },
    {
      title: "Annotations flatten tuples",
      wrong: `const pair: (string | number)[] = ["age", 36];
pair[0].toUpperCase(); // error`,
      right: `const pair = ["age", 36] as const satisfies readonly [string, number];
pair[0].toUpperCase(); // "AGE"`,
      explanation:
        "The array annotation makes every element a union. as const satisfies keeps the fixed positions and their types.",
    },
  ],
  playground: {
    prompt:
      "Change the theme to \"drak\" and run it. Then delete satisfies and run again to see the typo slip through.",
    code: `type Theme = "light" | "dark";

const config = {
  theme: "dark",
  pageSize: 20,
} as const satisfies { theme: Theme; pageSize: number };

console.log(config.theme, config.pageSize);`,
  },
  practice: [
    {
      id: "satisfies-1",
      kind: "predict-type",
      prompt: "What is the type of config.theme?",
      code: `const config = {
  theme: "dark",
} satisfies { theme: "light" | "dark" };`,
      options: [`"dark"`, `"light" | "dark"`, "string", "unknown"],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "satisfies validates without replacing the inferred literal type, so theme stays \"dark\".",
      whyWrong: [
        {
          option: `"light" | "dark"`,
          reason: "That would be the type if you annotated the variable instead.",
        },
        {
          option: "string",
          reason: "No widening happens; the literal is preserved.",
        },
        {
          option: "unknown",
          reason: "The type is known precisely.",
        },
      ],
    },
    {
      id: "satisfies-2",
      kind: "choose",
      prompt:
        "You want a config object validated against a type and literal values kept. Which do you write?",
      options: [
        `as const satisfies Config`,
        `: Config`,
        `as const`,
        `as Config`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "as const keeps values precise and readonly, while satisfies checks them against Config.",
      whyWrong: [
        {
          option: `: Config`,
          reason: "An annotation validates, but it replaces the inferred literal types.",
        },
        {
          option: `as const`,
          reason: "That freezes types but checks nothing against Config.",
        },
        {
          option: `as Config`,
          reason: "An assertion forces the type and skips real checking.",
        },
      ],
    },
    {
      id: "satisfies-3",
      kind: "spot-error",
      prompt: "What does the compiler report for this value?",
      code: `const config = {
  theme: "drak",
} as const satisfies { theme: "light" | "dark" };`,
      options: [
        `Type '"drak"' is not assignable to type '"light" | "dark"'.`,
        "Type 'string' is not assignable to type 'Theme'.",
        "Cannot find name 'satisfies'.",
        "No error: as const disables checking.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "satisfies compares the inferred literal \"drak\" with the allowed union and reports the typo.",
      whyWrong: [
        {
          option: "Type 'string' is not assignable to type 'Theme'.",
          reason: "The literal type is reported, not the widened string.",
        },
        {
          option: "Cannot find name 'satisfies'.",
          reason: "satisfies is an operator, not an identifier.",
        },
        {
          option: "No error: as const disables checking.",
          reason: "as const freezes types; it does not skip validation.",
        },
      ],
    },
  ],
  recap: [
    "satisfies validates a value without changing its inferred type.",
    "Use an annotation when the declared type should win.",
    "as const satisfies is the pattern for precise, checked config objects.",
  ],
};
