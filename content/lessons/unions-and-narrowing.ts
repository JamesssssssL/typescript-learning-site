import type { Lesson } from "@/lib/lessons";

export const unionsAndNarrowing: Lesson = {
  slug: "unions-and-narrowing",
  title: "Unions and narrowing",
  summary: "Let a value be one of several types, then prove which one it is.",
  level: "beginner",
  order: 5,
  concept: [
    "A union says a value can be one of several types. Narrowing uses a runtime check to tell TypeScript which one it is right now.",
    "Inside a union you can only use members that every type shares. A check such as typeof narrows the value for the branch that follows.",
  ],
  example: {
    code: `type Id = string | number;

function formatId(id: Id) {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0);
}`,
    notes: [
      "typeof, in, instanceof, and equality checks all narrow.",
      "Narrowing is flow-sensitive: it applies only inside the guarded branch.",
      "A discriminated union uses a shared literal property to narrow whole objects.",
    ],
  },
  gotchas: [
    {
      title: "No narrowing, no string methods",
      wrong: `function upper(id: string | number) {
  return id.toUpperCase();
}`,
      right: `function upper(id: string | number) {
  return typeof id === "string" ? id.toUpperCase() : String(id);
}`,
      explanation:
        "toUpperCase exists on string but not on number, so the union has no such member until you check.",
    },
    {
      title: "Truthiness skips valid falsy values",
      wrong: `function show(value?: string) {
  if (value) return value.toUpperCase();
  return "missing";
}`,
      right: `function show(value?: string) {
  if (value !== undefined) return value.toUpperCase();
  return "missing";
}`,
      explanation:
        "The empty string is a valid string, but it is falsy. Check for undefined explicitly when every string matters.",
    },
    {
      title: "Discriminate objects with a literal kind",
      wrong: `type Shape = { kind: string; radius?: number; side?: number };`,
      right: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };`,
      explanation:
        "A literal kind on each member lets a switch narrow the whole object and its properties.",
    },
  ],
  playground: {
    prompt:
      "Remove the typeof check and run it. Then add a boolean to the union and handle it.",
    code: `type Id = string | number;

function formatId(id: Id) {
  if (typeof id === "string") return id.toUpperCase();
  return id.toFixed(0);
}

console.log(formatId("abc"));
console.log(formatId(42));`,
  },
  practice: [
    {
      id: "unions-1",
      kind: "predict-type",
      prompt: "What is the type of value?",
      code: `const value = Math.random() > 0.5 ? "yes" : 0;`,
      options: ["string", "number", "string | number", "any"],
      correctIndex: 2,
      optionFormat: "code",
      explanation:
        "Each branch contributes a type, and the result is their union: string | number.",
      whyWrong: [
        {
          option: "string",
          reason: "Only one branch is a string; the other is a number.",
        },
        {
          option: "number",
          reason: "Only one branch is a number; the other is a string.",
        },
        {
          option: "any",
          reason: "Both branches have known types, so no any is needed.",
        },
      ],
    },
    {
      id: "unions-2",
      kind: "spot-error",
      prompt: "What does the compiler report inside this function?",
      code: `function upper(id: string | number) {
  return id.toUpperCase();
}`,
      options: [
        "Property 'toUpperCase' does not exist on type 'string | number'.",
        "Type 'string' is not assignable to type 'number'.",
        "Cannot find name 'id'.",
        "No error: both types support toUpperCase.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "The union only exposes members shared by both types. toUpperCase is string-only, so you must narrow first.",
      whyWrong: [
        {
          option: "Type 'string' is not assignable to type 'number'.",
          reason: "Nothing is being assigned here; the call is the problem.",
        },
        {
          option: "Cannot find name 'id'.",
          reason: "id is the parameter and is in scope.",
        },
        {
          option: "No error: both types support toUpperCase.",
          reason: "number has no toUpperCase method.",
        },
      ],
    },
    {
      id: "unions-3",
      kind: "choose",
      prompt:
        "How should you narrow a shape typed as a circle or a square?",
      code: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };`,
      options: [
        `switch (shape.kind) { ... }`,
        `typeof shape === "object"`,
        `(shape as any).radius`,
        `shape.radius ?? shape.side`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The literal kind is the discriminator. Switching on it narrows each branch to the right member.",
      whyWrong: [
        {
          option: `typeof shape === "object"`,
          reason: "Both members are objects, so this does not separate them.",
        },
        {
          option: `(shape as any).radius`,
          reason: "any removes checking and does not narrow anything.",
        },
        {
          option: `shape.radius ?? shape.side`,
          reason: "Neither property exists on both members, so this does not compile.",
        },
      ],
    },
  ],
  recap: [
    "A union allows several types; narrow before using type-specific members.",
    "typeof, in, instanceof, and literal checks narrow the value.",
    "Discriminated unions use a shared literal property to narrow objects.",
  ],
};
