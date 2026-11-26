import type { Lesson } from "@/lib/lessons";

export const inferenceAndAnnotations: Lesson = {
  slug: "inference-and-annotations",
  title: "Inference and annotations",
  summary: "When to let TypeScript guess, and when to write the type yourself.",
  level: "beginner",
  order: 2,
  concept: [
    "Inference is TypeScript working out a type from a value. An annotation is you stating the type up front.",
    "Annotate the boundaries: function parameters and exported APIs. Let inference handle local variables.",
  ],
  example: {
    code: `// Inferred: the value already tells the story
const framework = "Next.js";

// Annotated: a parameter has no value to infer from
function greet(name: string) {
  return \`Hello, \${name}\`;
}

// Annotated: the return type is part of the contract
function double(value: number): number {
  return value * 2;
}`,
    notes: [
      "Hover the function name to see the inferred return type.",
      "Parameters are never inferred from call sites, so annotate them.",
      "Annotate a return type when callers depend on it, or when you want the compiler to catch a changed return.",
    ],
  },
  gotchas: [
    {
      title: "An annotation can hide a mistake",
      wrong: `const ids: string[] = [];
ids.push(1); // error: number is not a string`,
      right: `const ids: number[] = [];
ids.push(1);`,
      explanation:
        "The annotation wins over the empty array. Choose the element type deliberately, or let the first push decide by leaving it inferred.",
    },
    {
      title: "JSON.parse returns any",
      wrong: `function parse(input: string) {
  return JSON.parse(input);
}
// the any spreads to every caller`,
      right: `function parse(input: string): unknown {
  return JSON.parse(input);
}
// callers must narrow before use`,
      explanation:
        "any silently disables checking. unknown forces the caller to prove the shape before touching it.",
    },
    {
      title: "let widens literals",
      wrong: `let status = "draft";
// type: string`,
      right: `let status: "draft" | "published" = "draft";
// type: "draft" | "published"`,
      explanation:
        "When only a few values are valid, annotate the union or use as const. Otherwise a typo like draft becomes assignable.",
    },
  ],
  playground: {
    prompt:
      "Remove the : string annotation from name and run it. Then add a return type to greet and make it wrong on purpose.",
    code: `const framework = "Next.js";

function greet(name: string) {
  return \`Hello, \${name}\`;
}

console.log(greet(framework));`,
  },
  practice: [
    {
      id: "inference-1",
      kind: "predict-type",
      prompt: "What is the type of mode?",
      code: `let mode = "dark";`,
      options: [`"dark"`, "string", "any", "unknown"],
      correctIndex: 1,
      optionFormat: "code",
      explanation:
        "let widens the literal to string because the binding can be reassigned. const mode = \"dark\" would keep \"dark\".",
      whyWrong: [
        {
          option: `"dark"`,
          reason: "That is the literal type. const would keep it; let widens it.",
        },
        {
          option: "any",
          reason: "any is an explicit escape hatch. Inference does not produce it here.",
        },
        {
          option: "unknown",
          reason:
            "unknown is the safe top type, not the inferred type of a string literal.",
        },
      ],
    },
    {
      id: "inference-2",
      kind: "spot-error",
      prompt: "What does strict mode report for this function?",
      code: `function add(a, b) {
  return a + b;
}`,
      options: [
        "Parameter 'a' implicitly has an 'any' type.",
        "Operator '+' cannot be applied to types 'any' and 'any'.",
        "A function must have an explicit return type.",
        "No error: parameters are inferred from the call site.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "Parameters have no value to infer from. Annotate them as numbers, or the compiler cannot check the call sites.",
      whyWrong: [
        {
          option: "Operator '+' cannot be applied to types 'any' and 'any'.",
          reason: "+ is allowed on any, which is exactly why any is dangerous.",
        },
        {
          option: "A function must have an explicit return type.",
          reason: "Return types are inferred. Only the parameters are the problem.",
        },
        {
          option: "No error: parameters are inferred from the call site.",
          reason: "TypeScript checks the declaration before it sees any call site.",
        },
      ],
    },
    {
      id: "inference-3",
      kind: "choose",
      prompt:
        "You are defining the argument type of an exported function. Annotate it or let inference decide?",
      options: [
        "Annotate the parameter",
        "Let inference decide",
        "Use any",
        "Use a type assertion",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "Parameters are a boundary: there is no value to infer from, and the type is part of the function contract.",
      whyWrong: [
        {
          option: "Let inference decide",
          reason: "Inference has no call-site value at the declaration to work from.",
        },
        {
          option: "Use any",
          reason: "any removes checking for every caller and hides real mistakes.",
        },
        {
          option: "Use a type assertion",
          reason:
            "An assertion only silences the compiler; it does not describe the contract.",
        },
      ],
    },
  ],
  recap: [
    "Infer locals, annotate boundaries such as parameters and exported returns.",
    "An annotation wins over inference, so it can hide a wrong initializer.",
    "Prefer unknown over any when the shape is genuinely unknown.",
  ],
};
