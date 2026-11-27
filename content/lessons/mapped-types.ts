import type { Lesson } from "@/lib/lessons";

export const mappedTypes: Lesson = {
  slug: "mapped-types",
  title: "Mapped types",
  summary: "Loop over a type's keys and build a new type from them.",
  level: "intermediate",
  order: 13,
  concept: [
    "A mapped type is a type-level loop: { [K in keyof T]: ... } runs once per key of T. The body decides the value type for each property.",
    "Mapped types can add or remove modifiers: ? makes keys optional, -? makes them required, readonly marks them, -readonly unlocks them.",
    "Key remapping with as lets you rename or drop keys, which is how libraries build getters, event maps, and filtered shapes.",
  ],
  example: {
    code: `type User = { id: string; name: string };

type Optional<T> = { [K in keyof T]?: T[K] };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };

type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type UserGetters = Getters<User>;
// { getId: () => string; getName: () => string }`,
    notes: [
      "The mapped type is erased; only the resulting type exists.",
      "-? removes optionality, -readonly removes readonly.",
      "Capitalize<string & K> is needed because keys can be numbers or symbols.",
    ],
  },
  gotchas: [
    {
      title: "String helpers need a string key",
      wrong: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<K>}\`]: () => T[K];
};`,
      right: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};`,
      explanation:
        "keyof T can include number or symbol keys. Intersecting with string narrows K enough for Capitalize.",
    },
    {
      title: "A mapped type is not a runtime object",
      wrong: `type Keys = { [K in "a" | "b"]: K };
console.log(Keys);`,
      right: `const keys = { a: "a", b: "b" } as const;
console.log(keys);`,
      explanation:
        "Types disappear when the code runs. If you need a value, write the object and derive its type with typeof.",
    },
    {
      title: "Plain mapping preserves ? and readonly",
      wrong: `type Concrete<T> = { [K in keyof T]: T[K] };
type User = Concrete<Partial<{ id: string }>>; // id still optional`,
      right: `type Concrete<T> = { [K in keyof T]-?: T[K] };
type User = Concrete<Partial<{ id: string }>>; // id required`,
      explanation:
        "A homomorphic mapped type copies modifiers. Add -? (or -readonly) when you want to strip them.",
    },
  ],
  playground: {
    prompt:
      "Add an age: number field to User, then change the getter name from get to read and run it. Notice the keys update automatically.",
    code: `type User = {
  id: string;
  name: string;
};

type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type UserGetters = Getters<User>;

const getters: UserGetters = {
  getId: () => "u1",
  getName: () => "Ada",
};

console.log(getters.getId(), getters.getName());`,
  },
  practice: [
    {
      id: "mapped-1",
      kind: "predict-type",
      prompt: "What is the type of Flags?",
      code: `type Flags = { [K in "dark" | "compact"]: boolean };`,
      options: [
        `{ dark: boolean; compact: boolean }`,
        `"dark" | "compact"`,
        `boolean`,
        `{ dark?: boolean; compact?: boolean }`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The mapping iterates over the two literals and creates a required boolean property for each.",
      whyWrong: [
        {
          option: `"dark" | "compact"`,
          reason: "That is the key union, not the object built from it.",
        },
        {
          option: "boolean",
          reason: "boolean is the value type for each key, not the whole object.",
        },
        {
          option: `{ dark?: boolean; compact?: boolean }`,
          reason: "No ? modifier appears in the mapping, so the keys are required.",
        },
      ],
    },
    {
      id: "mapped-2",
      kind: "choose",
      prompt: "Which mapped type removes readonly from every key?",
      options: [
        `{ -readonly [K in keyof T]: T[K] }`,
        `{ readonly [K in keyof T]: T[K] }`,
        `{ [K in keyof T]?: T[K] }`,
        `Readonly<T>`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The minus prefix strips a modifier; -readonly removes readonly from each property.",
      whyWrong: [
        {
          option: `{ readonly [K in keyof T]: T[K] }`,
          reason: "That adds readonly, the opposite of what is asked.",
        },
        {
          option: `{ [K in keyof T]?: T[K] }`,
          reason: "That adds the optional modifier, not removes readonly.",
        },
        {
          option: `Readonly<T>`,
          reason: "Readonly<T> adds readonly to every key.",
        },
      ],
    },
    {
      id: "mapped-3",
      kind: "spot-error",
      prompt: "What does the compiler report for this mapped type?",
      code: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<K>}\`]: () => T[K];
};`,
      options: [
        "Type 'K' does not satisfy the constraint 'string'.",
        "Type 'T' does not satisfy the constraint 'keyof T'.",
        "A mapped type cannot rename keys.",
        "No error: Capitalize accepts any key type.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "keyof T may contain number or symbol keys. Use Capitalize<string & K> so only string keys reach the helper.",
      whyWrong: [
        {
          option: "Type 'T' does not satisfy the constraint 'keyof T'.",
          reason: "T is the source type; the constraint complaint is about K.",
        },
        {
          option: "A mapped type cannot rename keys.",
          reason: "The as clause exists precisely to rename keys.",
        },
        {
          option: "No error: Capitalize accepts any key type.",
          reason: "Capitalize is constrained to string.",
        },
      ],
    },
  ],
  recap: [
    "{ [K in keyof T]: ... } maps over every key of a type.",
    "? and readonly add modifiers; -? and -readonly remove them.",
    "The as clause renames or filters keys.",
  ],
};
