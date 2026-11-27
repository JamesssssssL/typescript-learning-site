import type { Lesson } from "@/lib/lessons";

export const utilityTypes: Lesson = {
  slug: "utility-types",
  title: "Utility types",
  summary: "The built-in type transformations you will use every week.",
  level: "intermediate",
  order: 12,
  concept: [
    "TypeScript ships generic helpers that transform an existing type instead of making you retype it. Partial, Required, and Readonly change optionality and mutability. Pick, Omit, and Record select or reshape keys.",
    "ReturnType and Parameters pull types out of a function. Awaited unwraps promises. All of them are type-level only: they add nothing at runtime.",
    "Prefer a utility type over a hand-written duplicate. When the source type changes, the derived type follows.",
  ],
  example: {
    code: `type User = { id: string; name: string; email: string };

type Draft = Partial<User>;                 // every field optional
type Contact = Pick<User, "name" | "email">;
type PublicUser = Omit<User, "email">;
type ById = Record<string, User>;

type CreateResult = ReturnType<typeof createUser>;

function createUser(input: Required<Pick<User, "name">>): User {
  return { id: crypto.randomUUID(), email: "", ...input };
}`,
    notes: [
      "Partial and Readonly are shallow: they touch top-level keys only.",
      "Pick keeps the named keys; Omit removes them.",
      "Record<K, V> builds an object type from a key union.",
    ],
  },
  gotchas: [
    {
      title: "Partial is shallow",
      wrong: `type Settings = Partial<{ theme: { color: string } }>;
const settings: Settings = { theme: {} }; // error`,
      right: `type Settings = {
  theme?: Partial<{ color: string }>;
};`,
      explanation:
        "Partial makes theme optional, but the object inside theme still requires color. Apply Partial at the level you mean.",
    },
    {
      title: "Readonly is shallow too",
      wrong: `type State = Readonly<{ nested: { count: number } }>;
const state: State = { nested: { count: 0 } };
state.nested.count = 1; // allowed`,
      right: `type State = {
  readonly nested: { readonly count: number };
};`,
      explanation:
        "Only the top-level property is protected. A nested object can still be mutated unless it is also readonly.",
    },
    {
      title: "Omit does not distribute over a union",
      wrong: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };
type NoKind = Omit<Shape, "kind">; // shared keys only`,
      right: `type DistributiveOmit<T, K extends PropertyKey> =
  T extends unknown ? Omit<T, K> : never;
type NoKind = DistributiveOmit<Shape, "kind">;`,
      explanation:
        "Omit works on the union as one type, so only common keys survive. A conditional type applies Omit to each member.",
    },
  ],
  playground: {
    prompt:
      "Add a nickname to Draft, then try to leave out email from Contact and run it to see the required keys.",
    code: `type User = {
  id: string;
  name: string;
  email: string;
};

type Draft = Partial<User>;
type Contact = Pick<User, "name" | "email">;

const draft: Draft = { name: "Ada" };
const contact: Contact = { name: "Ada", email: "ada@example.com" };

console.log(draft, contact);`,
  },
  practice: [
    {
      id: "utility-1",
      kind: "predict-type",
      prompt: "What is the type of Draft?",
      code: `type User = { id: string; name: string };
type Draft = Partial<User>;`,
      options: [
        `{ id?: string; name?: string }`,
        `{ id: string; name: string }`,
        `{ id: string | undefined; name: string | undefined }`,
        "string | undefined",
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "Partial adds ? to every top-level property, so both keys become optional.",
      whyWrong: [
        {
          option: `{ id: string; name: string }`,
          reason: "That is the original type, before Partial.",
        },
        {
          option: `{ id: string | undefined; name: string | undefined }`,
          reason: "That keeps the keys required while adding undefined. Partial marks them optional.",
        },
        {
          option: "string | undefined",
          reason: "Partial returns an object type, not a value type.",
        },
      ],
    },
    {
      id: "utility-2",
      kind: "choose",
      prompt: "Which type is User without its email property?",
      code: `type User = { id: string; name: string; email: string };`,
      options: [
        `Omit<User, "email">`,
        `Pick<User, "email">`,
        `Partial<User>`,
        `Required<User>`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "Omit removes the named keys from the type and keeps the rest.",
      whyWrong: [
        {
          option: `Pick<User, "email">`,
          reason: "Pick keeps only email, which is the opposite.",
        },
        {
          option: `Partial<User>`,
          reason: "Partial makes every key optional; it removes nothing.",
        },
        {
          option: `Required<User>`,
          reason: "Required makes every key required; it removes nothing.",
        },
      ],
    },
    {
      id: "utility-3",
      kind: "spot-error",
      prompt: "What does the compiler report for this type?",
      code: `type User = { id: string; name: string };
type T = Pick<User, "id" | "nickname">;`,
      options: [
        `Type '"nickname"' does not satisfy the constraint 'keyof User'.`,
        `Type 'User' does not satisfy the constraint 'Pick'.`,
        "Property 'nickname' is missing in type 'User'.",
        "No error: Pick adds missing keys as optional.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "Pick only accepts keys that already exist on the source type. nickname is not one of them.",
      whyWrong: [
        {
          option: `Type 'User' does not satisfy the constraint 'Pick'.`,
          reason: "The direction is backwards; the key list is being checked against keyof User.",
        },
        {
          option: "Property 'nickname' is missing in type 'User'.",
          reason: "Nothing is being assigned; this is a type definition.",
        },
        {
          option: "No error: Pick adds missing keys as optional.",
          reason: "Pick never invents keys.",
        },
      ],
    },
  ],
  recap: [
    "Partial, Required, and Readonly are shallow transformations.",
    "Pick and Omit select or remove keys; Record builds one.",
    "ReturnType, Parameters, and Awaited read types from existing functions.",
  ],
};
