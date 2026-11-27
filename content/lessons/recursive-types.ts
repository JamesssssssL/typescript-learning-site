import type { Lesson } from "@/lib/lessons";

export const recursiveTypes: Lesson = {
  slug: "recursive-types",
  title: "Recursive types",
  summary: "Describe values that contain more of themselves.",
  level: "advanced",
  order: 17,
  concept: [
    "A recursive type refers to itself through a property, an array, or a union. A tree node that holds children, or JSON that can hold arrays and objects, needs this.",
    "The self-reference must pass through a structure the compiler can defer. Backing the type with an object, array, or union gives it a base case to stop on.",
    "Recursive conditional types transform nested data. Always include a stopping branch, and keep the recursion shallow: the compiler has an instantiation depth limit.",
  ],
  example: {
    code: `type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

type DeepReadonly<T> = T extends (infer U)[]
  ? readonly DeepReadonly<U>[]
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

const data = { tags: ["a", "b"] };
const frozen: DeepReadonly<typeof data> = data;
// frozen.tags[0] = "c"; // error`,
    notes: [
      "Json recurses through arrays and objects, which gives it a base case.",
      "DeepReadonly stops at primitives with the final : T branch.",
      "Each recursive call must consume part of the type or the compiler gives up.",
    ],
  },
  gotchas: [
    {
      title: "A direct alias cycle is illegal",
      wrong: `type Loop = Loop;`,
      right: `type Tree = {
  value: string;
  children: Tree[];
};`,
      explanation:
        "The recursion has to go through an object, array, or union so the compiler can resolve it incrementally.",
    },
    {
      title: "Mapped types erase function signatures",
      wrong: `type Deep<T> = { [K in keyof T]: Deep<T[K]> };
type F = Deep<() => void>; // {}`,
      right: `type Deep<T> = T extends (...args: never[]) => unknown
  ? T
  : { [K in keyof T]: Deep<T[K]> };`,
      explanation:
        "A mapped type over a function maps its properties, not its call signature, and functions have none. Stop recursion at functions.",
    },
    {
      title: "JSON is stricter than JavaScript",
      wrong: `type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
const d: Json = new Date();`,
      right: `type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
const d: Json = new Date().toISOString();`,
      explanation:
        "A JSON type models only what JSON can carry. Date, undefined, and functions are not part of it.",
    },
  ],
  playground: {
    prompt:
      "Add a nested comments array to data, then uncomment the assignment and run it to see DeepReadonly block the write.",
    code: `type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

type DeepReadonly<T> = T extends (infer U)[]
  ? readonly DeepReadonly<U>[]
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

const data = {
  name: "Ada",
  scores: [90, 85],
  meta: { active: true },
} satisfies Json;

const frozen: DeepReadonly<typeof data> = data;

console.log(frozen.name, frozen.scores[0]);
// frozen.name = "Grace"; // uncomment and run`,
  },
  practice: [
    {
      id: "recursive-1",
      kind: "spot-error",
      prompt: "What does the compiler report for this alias?",
      code: `type Loop = Loop;`,
      options: [
        "Type alias 'Loop' circularly references itself.",
        "Cannot find name 'Loop'.",
        "Type 'Loop' is not assignable to type 'Loop'.",
        "No error: a type may refer to itself.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "A bare self-reference never resolves. Recurse through an object, array, or union so there is a structure to expand.",
      whyWrong: [
        {
          option: "Cannot find name 'Loop'.",
          reason: "The name is declared; the problem is the cycle.",
        },
        {
          option: "Type 'Loop' is not assignable to type 'Loop'.",
          reason: "No assignment is happening here.",
        },
        {
          option: "No error: a type may refer to itself.",
          reason: "Self-reference is allowed only through a structure, not directly.",
        },
      ],
    },
    {
      id: "recursive-2",
      kind: "predict-type",
      prompt: "What is the type of node.next?",
      code: `type Node = {
  value: number;
  next: Node | null;
};`,
      options: ["Node | null", "Node", "null", "unknown"],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The next property is declared as Node or null, so the recursive reference stops at null at the end of the chain.",
      whyWrong: [
        {
          option: "Node",
          reason: "The union includes null for the end of the list.",
        },
        {
          option: "null",
          reason: "null is only one branch; a node can continue.",
        },
        {
          option: "unknown",
          reason: "The type is fully declared, not unknown.",
        },
      ],
    },
    {
      id: "recursive-3",
      kind: "choose",
      prompt: "Which value fits a Json type?",
      options: [
        `{ id: 1, tags: ["a", "b"] }`,
        `new Date()`,
        `undefined`,
        `() => "hi"`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "JSON supports objects, arrays, strings, numbers, booleans, and null only.",
      whyWrong: [
        {
          option: `new Date()`,
          reason: "Date is an object with behavior, not a JSON value. Convert it to an ISO string.",
        },
        {
          option: `undefined`,
          reason: "undefined has no JSON representation.",
        },
        {
          option: `() => "hi"`,
          reason: "Functions cannot be serialized to JSON.",
        },
      ],
    },
  ],
  recap: [
    "Recursive types refer to themselves through objects, arrays, or unions.",
    "Recursive conditional types need a base case and a depth-conscious shape.",
    "JSON models data, not JavaScript objects with methods.",
  ],
};
