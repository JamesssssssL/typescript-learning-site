import type { Lesson } from "@/lib/lessons";

export const keyofAndIndexedAccess: Lesson = {
  slug: "keyof-and-indexed-access",
  title: "keyof and indexed access",
  summary: "Derive property names and value types instead of repeating them.",
  level: "intermediate",
  order: 11,
  concept: [
    "keyof T builds a union of T's property names. User[\"name\"] reads the type stored at one property. Together they let a function accept only real keys and return the matching value type.",
    "Pair them with a generic: <T, K extends keyof T> ties the key argument to the object, so obj[key] type-checks and the result is T[K] instead of a broad union.",
    "Both operators work on any type, including the type of a value obtained with typeof.",
  ],
  example: {
    code: `type User = { id: string; name: string; age: number };

type UserKey = keyof User;        // "id" | "name" | "age"
type NameType = User["name"];     // string

function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const age = get({ name: "Ada", age: 36 }, "age"); // number`,
    notes: [
      "keyof produces a union of literal keys, not string.",
      "T[K] is an indexed access type. It follows the key you pass.",
      "keyof typeof config reads keys from the value's inferred type.",
    ],
  },
  gotchas: [
    {
      title: "A string key is wider than the real keys",
      wrong: `type User = { id: string };

function get(obj: User, key: string) {
  return obj[key]; // no index signature
}`,
      right: `type User = { id: string };

function get(obj: User, key: keyof User) {
  return obj[key];
}`,
      explanation:
        "string could be any name, including one User does not have. keyof User limits the argument to real properties.",
    },
    {
      title: "typeof is needed to read a value's type",
      wrong: `const config = { mode: "dark" };
type ConfigKey = keyof config;`,
      right: `const config = { mode: "dark" };
type ConfigKey = keyof typeof config;`,
      explanation:
        "config is a value, not a type. typeof converts it to its type before keyof can read the keys.",
    },
    {
      title: "Object values widen without as const",
      wrong: `const config = { mode: "dark" };
type Mode = typeof config.mode; // string`,
      right: `const config = { mode: "dark" } as const;
type Mode = typeof config.mode; // "dark"`,
      explanation:
        "A mutable object property widens to its general type. as const keeps the literal so the derived type is precise.",
    },
  ],
  playground: {
    prompt:
      "Call get with the real key name, then uncomment the email call and run it to see how keyof prevents a typo.",
    code: `type User = {
  id: string;
  name: string;
  age: number;
};

function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user: User = { id: "u1", name: "Ada", age: 36 };

console.log(get(user, "name"));
// console.log(get(user, "email")); // uncomment and run`,
  },
  practice: [
    {
      id: "keyof-1",
      kind: "predict-type",
      prompt: "What is the type of Keys?",
      code: `type Keys = keyof { a: string; b: number };`,
      options: [
        `"a" | "b"`,
        "string | number",
        "string",
        `{ a: string; b: number }`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "keyof returns a union of the property names as literal types.",
      whyWrong: [
        {
          option: "string | number",
          reason: "Those are the value types, not the keys.",
        },
        {
          option: "string",
          reason: "The keys are string literals, but keyof preserves which ones.",
        },
        {
          option: `{ a: string; b: number }`,
          reason: "That is the original object type, not its keys.",
        },
      ],
    },
    {
      id: "keyof-2",
      kind: "predict-type",
      prompt: "What is the type of Tags?",
      code: `type Item = { id: string; tags: string[] };
type Tags = Item["tags"];`,
      options: ["string", "string[]", `"tags"`, "unknown"],
      correctIndex: 1,
      optionFormat: "code",
      explanation:
        "Indexed access looks up the type stored at that key, which is string[].",
      whyWrong: [
        {
          option: "string",
          reason: "string is the element type, not the type of the tags property.",
        },
        {
          option: `"tags"`,
          reason: "That is the key literal; indexed access returns the value type.",
        },
        {
          option: "unknown",
          reason: "The key exists, so the type is known exactly.",
        },
      ],
    },
    {
      id: "keyof-3",
      kind: "spot-error",
      prompt: "What does the compiler report inside get?",
      code: `function get(obj: { id: string }, key: string) {
  return obj[key];
}`,
      options: [
        "Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ id: string; }'.",
        "Cannot find name 'key'.",
        "Type 'string' is not assignable to type '{ id: string; }'.",
        "No error: any key is allowed on an object.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "The object has no index signature, so an arbitrary string is rejected. Use keyof typeof obj, or a generic K extends keyof T.",
      whyWrong: [
        {
          option: "Cannot find name 'key'.",
          reason: "key is the parameter and is in scope.",
        },
        {
          option: "Type 'string' is not assignable to type '{ id: string; }'.",
          reason: "The key is not being assigned to the object type.",
        },
        {
          option: "No error: any key is allowed on an object.",
          reason: "Without an index signature, only declared keys are allowed.",
        },
      ],
    },
  ],
  recap: [
    "keyof T is the union of T's property names.",
    "T[K] is the type stored at key K.",
    "Use <K extends keyof T> to keep a key tied to its object.",
  ],
};
