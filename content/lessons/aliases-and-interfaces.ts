import type { Lesson } from "@/lib/lessons";

export const aliasesAndInterfaces: Lesson = {
  slug: "aliases-and-interfaces",
  title: "Aliases and interfaces",
  summary: "Two ways to name a shape, and the jobs each one does best.",
  level: "beginner",
  order: 8,
  concept: [
    "type and interface both name a shape. Use interface for object contracts that may extend or merge, and type for unions and computed shapes.",
    "The two overlap a lot. The practical rule is to pick one convention for object shapes and use type where interface cannot go.",
  ],
  example: {
    code: `interface User {
  name: string;
}

interface User {
  age: number;
}

type Id = string | number;
type Admin = User & { role: "admin" };`,
    notes: [
      "Declaring the same interface twice merges the members.",
      "A type alias cannot be reopened or merged.",
      "Both can extend, but only a type can be a union.",
    ],
  },
  gotchas: [
    {
      title: "Merging can surprise you",
      wrong: `interface Config { debug: boolean }
interface Config { debug: boolean } // duplicate identifier`,
      right: `interface Config { debug: boolean }
interface Extra { verbose: boolean }
type FullConfig = Config & Extra;`,
      explanation:
        "Merging is useful for augmenting libraries, but duplicate members collide. Compose with an intersection instead.",
    },
    {
      title: "An interface cannot extend a union",
      wrong: `interface Id extends string | number {}`,
      right: `type Id = string | number;`,
      explanation:
        "Interfaces describe object shapes. A union of primitives belongs in a type alias.",
    },
    {
      title: "Mapped types are type-alias syntax",
      wrong: `interface Keys {
  [K in "a" | "b"]: number;
}`,
      right: `type Keys = {
  [K in "a" | "b"]: number;
};`,
      explanation:
        "A mapped type computes properties from a union. Interfaces cannot declare one.",
    },
  ],
  playground: {
    prompt:
      "Declare User a third time with a conflicting age type and run it. Then convert the merged shape to an intersection.",
    code: `interface User {
  name: string;
}

interface User {
  age: number;
}

type Id = string | number;

const ada: User = { name: "Ada", age: 36 };
const id: Id = 42;

console.log(ada, id);`,
  },
  practice: [
    {
      id: "aliases-1",
      kind: "choose",
      prompt: "Which declaration can represent a union of two strings?",
      options: [
        "A type alias",
        "An interface",
        "An enum",
        "A class",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "A type alias can name any type, including unions. An interface describes an object shape.",
      whyWrong: [
        {
          option: "An interface",
          reason: "An interface can only describe an object shape, not a union.",
        },
        {
          option: "An enum",
          reason: "An enum creates named runtime constants, not a union alias.",
        },
        {
          option: "A class",
          reason: "A class creates a runtime value and an instance shape.",
        },
      ],
    },
    {
      id: "aliases-2",
      kind: "spot-error",
      prompt: "What does the compiler report for this assignment?",
      code: `interface User { name: string }
interface User { age: number }
const user: User = { name: "Ada" };`,
      options: [
        "Property 'age' is missing in type '{ name: string; }' but required in type 'User'.",
        "Duplicate identifier 'User'.",
        "Property 'name' is missing in type '{ age: number; }'.",
        "No error: merged interfaces make every property optional.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "The two declarations merge into one type with both name and age. The object is missing age.",
      whyWrong: [
        {
          option: "Duplicate identifier 'User'.",
          reason: "Interface declarations merge; duplicate members would collide, not the names.",
        },
        {
          option: "Property 'name' is missing in type '{ age: number; }'.",
          reason: "name is present in the object literal.",
        },
        {
          option: "No error: merged interfaces make every property optional.",
          reason: "Merging adds required members; it does not relax them.",
        },
      ],
    },
    {
      id: "aliases-3",
      kind: "choose",
      prompt:
        "You are defining a public object shape that other files may extend. Which is the better default?",
      options: ["interface", "type alias", "enum", "any"],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "An interface extends cleanly and supports declaration merging, which is useful for public contracts.",
      whyWrong: [
        {
          option: "type alias",
          reason: "A type works, but it cannot be reopened by other files that need to augment it.",
        },
        {
          option: "enum",
          reason: "An enum models a set of named values, not an object shape.",
        },
        {
          option: "any",
          reason: "any removes the contract entirely.",
        },
      ],
    },
  ],
  recap: [
    "type and interface both name shapes; interface can merge and extend.",
    "Use type for unions and mapped or computed types.",
    "Pick one convention for object shapes and stay consistent.",
  ],
};
