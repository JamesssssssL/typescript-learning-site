import type { Lesson } from "@/lib/lessons";

export const generics: Lesson = {
  slug: "generics",
  title: "Generics",
  summary: "Write a function once and keep the exact type that flows through it.",
  level: "intermediate",
  order: 9,
  concept: [
    "A generic is a type parameter: a placeholder for a type that is filled in when the code is used. It lets one function work with many types without falling back to any.",
    "Think of T as a variable for types. TypeScript infers it from the arguments you pass, so callers rarely write it by hand.",
    "A constraint narrows what T can be. <T extends { id: string }> says every T must have an id, which lets the body read item.id safely.",
  ],
  example: {
    code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const names = pluck([{ name: "Ada" }, { name: "Alan" }], "name");
// names: string[]`,
    notes: [
      "T is inferred at each call site: first([1, 2]) gives number | undefined.",
      "K extends keyof T keeps key tied to a real property of T.",
      "The return type T[K][] is computed from the parameters, not guessed.",
    ],
  },
  gotchas: [
    {
      title: "any[] throws the type away",
      wrong: `function first(items: any[]): any {
  return items[0];
}`,
      right: `function first<T>(items: T[]): T | undefined {
  return items[0];
}`,
      explanation:
        "With any, the caller gets nothing back. A type parameter carries the input type through to the result.",
    },
    {
      title: "An unconstrained T has no properties",
      wrong: `function label<T>(value: T) {
  return value.name; // error
}`,
      right: `function label<T extends { name: string }>(value: T) {
  return value.name;
}`,
      explanation:
        "T could be anything, so the body cannot assume a name exists. A constraint promises the members the body needs.",
    },
    {
      title: "TSX confuses <T> with a JSX tag",
      wrong: `// in a .tsx file
const identity = <T>(value: T) => value;`,
      right: `// in a .tsx file
const identity = <T,>(value: T) => value;`,
      explanation:
        "In .tsx files the parser sees <T> as the start of a JSX element. The trailing comma marks it as a type parameter list.",
    },
  ],
  playground: {
    prompt:
      "Call first with a number array and a string array. Then uncomment the last line and run it to see why the result must be narrowed.",
    code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}

const num = first([10, 20]);
const word = first(["a", "b"]);

console.log(num, word);
// console.log(word.toUpperCase()); // uncomment and run`,
  },
  practice: [
    {
      id: "generics-1",
      kind: "predict-type",
      prompt: "What is the type of value?",
      code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}

const value = first([1, 2, 3]);`,
      options: ["number", "number | undefined", "unknown", "any"],
      correctIndex: 1,
      optionFormat: "code",
      explanation:
        "T is inferred as number, and the return type includes undefined because an empty array is possible.",
      whyWrong: [
        {
          option: "number",
          reason: "The return type is T | undefined; indexing may find nothing.",
        },
        {
          option: "unknown",
          reason: "T is inferred from the argument, so it is number, not unknown.",
        },
        {
          option: "any",
          reason: "The generic preserves the type; nothing here uses any.",
        },
      ],
    },
    {
      id: "generics-2",
      kind: "spot-error",
      prompt: "What does the compiler report inside label?",
      code: `function label<T>(value: T) {
  return value.name;
}`,
      options: [
        "Property 'name' does not exist on type 'T'.",
        "Type 'T' is not assignable to type 'string'.",
        "Cannot find name 'value'.",
        "No error: T is inferred from the argument.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "An unconstrained T could be a number or null, so no property is known to exist. Add a constraint such as T extends { name: string }.",
      whyWrong: [
        {
          option: "Type 'T' is not assignable to type 'string'.",
          reason: "Nothing is being assigned to a string here.",
        },
        {
          option: "Cannot find name 'value'.",
          reason: "value is the parameter and is in scope.",
        },
        {
          option: "No error: T is inferred from the argument.",
          reason: "Inference fills T with the caller's type; it does not grant members inside the body.",
        },
      ],
    },
    {
      id: "generics-3",
      kind: "choose",
      prompt: "Which signature lets the body read item.id safely?",
      options: [
        `function byId<T extends { id: string }>(item: T)`,
        `function byId<T>(item: T)`,
        `function byId(item: unknown)`,
        `function byId(item: object)`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "T extends { id: string } guarantees an id while still preserving the rest of the caller's type.",
      whyWrong: [
        {
          option: `function byId<T>(item: T)`,
          reason: "An unconstrained T has no known properties.",
        },
        {
          option: `function byId(item: unknown)`,
          reason: "unknown must be narrowed before you can read anything.",
        },
        {
          option: `function byId(item: object)`,
          reason: "object has no id property, so reading item.id still fails.",
        },
      ],
    },
  ],
  recap: [
    "A generic is a type parameter filled in at the call site.",
    "Constraints declare the members the body is allowed to use.",
    "In .tsx files, write <T,> so the parser does not see JSX.",
  ],
};
