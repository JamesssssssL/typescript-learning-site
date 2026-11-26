import type { Lesson } from "@/lib/lessons";

export const anyUnknownNever: Lesson = {
  slug: "any-unknown-never",
  title: "any, unknown, and never",
  summary: "The escape hatch, the safe escape hatch, and the type of no value.",
  level: "beginner",
  order: 7,
  concept: [
    "any turns checking off, unknown is the safe version of any, and never means a value that cannot exist.",
    "Reach for unknown when data comes from outside your program: JSON, form input, or a third-party API.",
  ],
  example: {
    code: `let loose: any = "text";
loose = 42; // allowed

let safe: unknown = "text";
if (typeof safe === "string") {
  safe.toUpperCase();
}

function fail(message: string): never {
  throw new Error(message);
}`,
    notes: [
      "unknown accepts any value, but you must narrow it before use.",
      "never is the return type of a function that never returns.",
      "never is also the empty union: no value belongs to it.",
    ],
  },
  gotchas: [
    {
      title: "any spreads through every caller",
      wrong: `function parse(input: string): any {
  return JSON.parse(input);
}
// callers get any and stop checking`,
      right: `function parse(input: string): unknown {
  return JSON.parse(input);
}
// callers must narrow before use`,
      explanation:
        "One any in a signature disables checking downstream. unknown keeps the boundary honest.",
    },
    {
      title: "unknown needs a check before use",
      wrong: `let value: unknown = "text";
value.toUpperCase();`,
      right: `let value: unknown = "text";
if (typeof value === "string") value.toUpperCase();`,
      explanation:
        "unknown could be anything, so TypeScript asks you to prove the type first.",
    },
    {
      title: "never is not void",
      wrong: `function log(message: string): never {
  console.log(message); // returns undefined
}`,
      right: `function fail(message: string): never {
  throw new Error(message);
}`,
      explanation:
        "void means the function returns nothing useful. never means it cannot return at all.",
    },
  ],
  playground: {
    prompt:
      "Change unknown to any and see the checks disappear. Then change it to string and run the parser again.",
    code: `function parse(input: string): unknown {
  return JSON.parse(input);
}

const value = parse('{"name":"Ada"}');

if (typeof value === "object" && value !== null && "name" in value) {
  console.log(value.name);
}

function fail(message: string): never {
  throw new Error(message);
}`,
  },
  practice: [
    {
      id: "any-1",
      kind: "choose",
      prompt: "What is the safest type for the result of JSON.parse?",
      options: ["unknown", "any", "object", "never"],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "Parsed JSON can be anything, and unknown forces callers to narrow before touching it.",
      whyWrong: [
        {
          option: "any",
          reason: "any disables checking and lets mistakes spread silently.",
        },
        {
          option: "object",
          reason: "JSON can also be a string, number, boolean, or null.",
        },
        {
          option: "never",
          reason: "never means no value exists, which is the opposite of parsed data.",
        },
      ],
    },
    {
      id: "any-2",
      kind: "spot-error",
      prompt: "What does the compiler report here?",
      code: `let value: unknown = "text";
value.toUpperCase();`,
      options: [
        "'value' is of type 'unknown'.",
        "Property 'toUpperCase' does not exist on type 'string'.",
        "Type 'unknown' is not assignable to type 'string'.",
        "No error: unknown works like any.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "unknown has no known members. Narrow it with typeof before calling a string method.",
      whyWrong: [
        {
          option: "Property 'toUpperCase' does not exist on type 'string'.",
          reason: "string does have toUpperCase; the problem is that value is unknown.",
        },
        {
          option: "Type 'unknown' is not assignable to type 'string'.",
          reason: "There is no assignment in this snippet.",
        },
        {
          option: "No error: unknown works like any.",
          reason: "unknown is deliberately stricter than any.",
        },
      ],
    },
    {
      id: "any-3",
      kind: "choose",
      prompt: "What return type fits a function that always throws?",
      code: `function fail(message: string) {
  throw new Error(message);
}`,
      options: ["never", "void", "undefined", "any"],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The function never produces a value, so never describes it exactly.",
      whyWrong: [
        {
          option: "void",
          reason: "void means it returns, just without a useful value.",
        },
        {
          option: "undefined",
          reason: "The function does not return undefined; it does not return at all.",
        },
        {
          option: "any",
          reason: "any would hide the fact that control never comes back.",
        },
      ],
    },
  ],
  recap: [
    "any disables checking; unknown keeps it on and requires narrowing.",
    "Use unknown at boundaries such as JSON and user input.",
    "never describes a function that cannot return or an impossible type.",
  ],
};
