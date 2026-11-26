import type { Lesson } from "@/lib/lessons";

export const primitiveTypes: Lesson = {
  slug: "primitive-types",
  title: "Primitive types",
  summary: "The seven building blocks that every other type is made from.",
  level: "beginner",
  order: 1,
  concept: [
    "A primitive is a single, immutable value. TypeScript has seven: string, number, boolean, bigint, symbol, null, and undefined.",
    "You rarely write those names by hand. TypeScript infers them from the value you assign.",
  ],
  example: {
    code: `const title = "TypeScript";   // string
const lessons = 12;          // number
const isPublished = true;    // boolean

let score: number;           // declared, not assigned yet
score = 0;

const nothing: null = null;
const missing: undefined = undefined;`,
    notes: [
      "Hover any variable in your editor to see the type TypeScript inferred.",
      "Prefer const: it keeps the value fixed and often gives a narrower type.",
      "null and undefined are values and types. Under strict mode they are not assignable to string or number.",
    ],
  },
  gotchas: [
    {
      title: "const keeps a literal, let widens it",
      wrong: `const mode = "dark";
// type: "dark"`,
      right: `let mode = "dark";
// type: string`,
      explanation:
        "A const binding cannot change, so TypeScript keeps the exact literal. let can be reassigned, so the type widens to the general type.",
    },
    {
      title: "NaN is a number",
      wrong: `const result = Number("abc");
result === NaN; // always false`,
      right: `const result = Number("abc");
Number.isNaN(result); // true`,
      explanation:
        "NaN has type number, and NaN is never equal to itself. Use Number.isNaN instead of ===.",
    },
    {
      title: "Optional does not mean null",
      wrong: `function greet(name?: string) {
  return name.toUpperCase(); // error
}`,
      right: `function greet(name?: string) {
  return name?.toUpperCase() ?? "HELLO";
}`,
      explanation:
        "An optional parameter has type string | undefined. Narrow it before you use it.",
    },
  ],
  playground: {
    prompt:
      "Change the annotation on score to string, run it, then put it back. Try hovering each value in your editor too.",
    code: `const title = "TypeScript";
const lessons = 12;
const isPublished = true;

let score: number = 0;
score = 10;

console.log(title, lessons, isPublished, score);`,
  },
  practice: [
    {
      id: "primitive-1",
      kind: "predict-type",
      prompt: "What is the type of count?",
      code: `const count = 3;`,
      options: ["3", "number", "any", "unknown"],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "const keeps the literal type. If it were let count = 3, the type would widen to number.",
      whyWrong: [
        {
          option: "number",
          reason: "That is the widened type. const does not widen a primitive literal.",
        },
        {
          option: "any",
          reason: "any turns off checking. Nothing here opts out of the type system.",
        },
        {
          option: "unknown",
          reason:
            "unknown is the safe top type, but TypeScript still infers the exact literal here.",
        },
      ],
    },
    {
      id: "primitive-2",
      kind: "spot-error",
      prompt: "What does the compiler report for this line?",
      code: `let total: number = "10";`,
      options: [
        "Type 'string' is not assignable to type 'number'.",
        "Type 'number' is not assignable to type 'string'.",
        "Cannot find name 'total'.",
        "No error: the string is converted to a number.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "The annotation fixes total as number, but the initializer is a string. Change the value to 10, or the annotation to string.",
      whyWrong: [
        {
          option: "Type 'number' is not assignable to type 'string'.",
          reason: "The direction is backwards: the value is a string and the target is a number.",
        },
        {
          option: "Cannot find name 'total'.",
          reason: "total is declared on the same line, so the name resolves.",
        },
        {
          option: "No error: the string is converted to a number.",
          reason: "TypeScript does not convert values. It reports the mismatch.",
        },
      ],
    },
    {
      id: "primitive-3",
      kind: "fix",
      prompt: "Which version compiles and still allows the reassignment?",
      code: `const price = 9.99;
price = 10.99;`,
      options: [
        `let price = 9.99;
price = 10.99;`,
        `const price: number = 9.99;
price = 10.99;`,
        `const price = 9.99;
price = 10.99 as const;`,
        `let price: string = 9.99;
price = 10.99;`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "A const binding cannot be reassigned. Use let when the value changes, and keep const when it does not.",
      whyWrong: [
        {
          option: `const price: number = 9.99;
price = 10.99;`,
          reason: "An annotation does not make a const reassignable.",
        },
        {
          option: `const price = 9.99;
price = 10.99 as const;`,
          reason: "as const changes the value type, not the binding rule.",
        },
        {
          option: `let price: string = 9.99;
price = 10.99;`,
          reason: "The annotation says string, but both values are numbers.",
        },
      ],
    },
  ],
  recap: [
    "Primitives are single immutable values; TypeScript infers them from the assigned value.",
    "const keeps literal types, let widens them.",
    "Optional values include undefined, so narrow before using them.",
  ],
};
