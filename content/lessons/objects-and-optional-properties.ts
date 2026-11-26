import type { Lesson } from "@/lib/lessons";

export const objectsAndOptionalProperties: Lesson = {
  slug: "objects-and-optional-properties",
  title: "Objects and optional properties",
  summary: "Describe a shape, mark what may be missing, and read it safely.",
  level: "beginner",
  order: 4,
  concept: [
    "An object type describes the properties a value must have. A question mark marks a property as optional, which adds undefined to its type.",
    "TypeScript checks object shapes structurally: any value with the required properties fits, no class or constructor needed.",
  ],
  example: {
    code: `type User = {
  name: string;
  age?: number;
};

const ada: User = { name: "Ada" };
const age = ada.age; // number | undefined`,
    notes: [
      "Optional means the property may be missing, not that it is null.",
      "const stops reassignment, not mutation: ada.name = \"Grace\" is allowed.",
      "Object literals get extra checks for properties that do not exist on the type.",
    ],
  },
  gotchas: [
    {
      title: "A typo in a property is caught",
      wrong: `const user: User = { name: "Ada", ag: 36 };`,
      right: `const user: User = { name: "Ada", age: 36 };`,
      explanation:
        "Object literals get excess property checks, so a misspelled key fails instead of being ignored.",
    },
    {
      title: "Optional properties need narrowing",
      wrong: `ada.age.toFixed(0);`,
      right: `ada.age?.toFixed(0) ?? "unknown";`,
      explanation:
        "age is number | undefined. Optional chaining and a fallback keep the code honest.",
    },
    {
      title: "const does not freeze an object",
      wrong: `const user = { name: "Ada" };
user.name = "Grace"; // allowed`,
      right: `const user: { readonly name: string } = { name: "Ada" };
user.name = "Grace"; // error`,
      explanation:
        "const protects the binding, not the properties. Use readonly to protect the shape.",
    },
  ],
  playground: {
    prompt:
      "Remove the ?? fallback and call age.toFixed(0) directly. Then add a readonly name and try to change it.",
    code: `type User = {
  name: string;
  age?: number;
};

const ada: User = { name: "Ada" };

function describe(user: User) {
  return \`\${user.name} is \${user.age ?? "unknown"} years old\`;
}

console.log(describe(ada));`,
  },
  practice: [
    {
      id: "objects-1",
      kind: "predict-type",
      prompt: "What is the type of age?",
      code: `type User = { name: string; age?: number };
const ada: User = { name: "Ada" };
const age = ada.age;`,
      options: ["number", "undefined", "number | undefined", "null"],
      correctIndex: 2,
      optionFormat: "code",
      explanation:
        "The optional marker adds undefined, so the property is number | undefined even though this object omits it.",
      whyWrong: [
        {
          option: "number",
          reason: "That ignores the optional marker and the possibility of undefined.",
        },
        {
          option: "undefined",
          reason: "It may be a number when the property is present.",
        },
        {
          option: "null",
          reason: "Optional means missing, not null. They are different values.",
        },
      ],
    },
    {
      id: "objects-2",
      kind: "spot-error",
      prompt: "What does the compiler report for this object literal?",
      code: `type User = { name: string; age?: number };
const user: User = { name: "Ada", ag: 36 };`,
      options: [
        "Object literal may only specify known properties, and 'ag' does not exist in type 'User'.",
        "Property 'age' is missing in type '{ name: string; ag: number; }'.",
        "Type 'number' is not assignable to type 'string'.",
        "No error: extra properties are allowed.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "Object literals are checked for excess properties. 'ag' is not on User, so the typo is reported.",
      whyWrong: [
        {
          option: "Property 'age' is missing in type '{ name: string; ag: number; }'.",
          reason: "age is optional, so it may be missing.",
        },
        {
          option: "Type 'number' is not assignable to type 'string'.",
          reason: "36 is assigned to ag, which does not exist at all.",
        },
        {
          option: "No error: extra properties are allowed.",
          reason: "Extra properties are allowed through a variable, but not in a fresh literal.",
        },
      ],
    },
    {
      id: "objects-3",
      kind: "fix",
      prompt: "Which line reads the optional age safely?",
      code: `type User = { name: string; age?: number };
const ada: User = { name: "Ada" };`,
      options: [
        `const label = ada.age?.toFixed(0) ?? "unknown";`,
        `const label = ada.age.toFixed(0);`,
        `const label = (ada.age as number).toFixed(0);`,
        `const label = ada.age!.toFixed(0);`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "Optional chaining stops at undefined, and the fallback gives you a string in both cases.",
      whyWrong: [
        {
          option: `const label = ada.age.toFixed(0);`,
          reason: "age may be undefined, so this does not compile.",
        },
        {
          option: `const label = (ada.age as number).toFixed(0);`,
          reason: "The assertion silences the error and still crashes at runtime.",
        },
        {
          option: `const label = ada.age!.toFixed(0);`,
          reason: "The non-null assertion also silences the compiler without a real check.",
        },
      ],
    },
  ],
  recap: [
    "Object types describe required and optional properties.",
    "Optional properties include undefined, so narrow before using them.",
    "readonly protects properties; const only protects the binding.",
  ],
};
