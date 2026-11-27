import type { Lesson } from "@/lib/lessons";

export const arraysAndTuples: Lesson = {
  slug: "arrays-and-tuples",
  title: "Arrays and tuples",
  summary: "Many values of one type, or a fixed list with a type per position.",
  level: "beginner",
  order: 3,
  concept: [
    "An array holds any number of values of one type. A tuple fixes the length and the type at each position.",
    "Use an array when the count can change. Use a tuple when the shape is a small, fixed record, such as a coordinate pair.",
  ],
  example: {
    code: `const scores: number[] = [90, 85, 77];
const names = ["Ada", "Grace"]; // string[]

const pair: [string, number] = ["Ada", 36];
const [personName, age] = pair; // personName: string, age: number`,
    notes: [
      "number[] and Array<number> mean the same thing.",
      "Tuple positions are typed individually, so pair[1] is a number.",
      "An empty array with no annotation infers never[].",
    ],
  },
  gotchas: [
    {
      title: "An empty array starts as never[]",
      wrong: `const items = [];
items.push("a"); // error: string is not never`,
      right: `const items: string[] = [];
items.push("a");`,
      explanation:
        "There is no element to infer from, so the array starts empty. Annotate the element type.",
    },
    {
      title: "Tuples check length, not just types",
      wrong: `const point: [number, number] = [1, 2, 3];`,
      right: `const point: [number, number] = [1, 2];`,
      explanation:
        "A tuple enforces both the position types and the exact length.",
    },
    {
      title: "sort mutates the original array",
      wrong: `const sorted = scores.sort();
// scores is now sorted too`,
      right: `const sorted = [...scores].sort();`,
      explanation:
        "sort and reverse change the array in place. Copy it first when you need both orders.",
    },
  ],
  playground: {
    prompt:
      "Push a string into scores and run it. Then make a tuple of three values and see what the compiler says.",
    code: `const scores: number[] = [90, 85, 77];
const point: [number, number] = [3, 4];

console.log(scores.map((score) => score + 5));
console.log(point[0] + point[1]);`,
  },
  practice: [
    {
      id: "arrays-1",
      kind: "predict-type",
      prompt: "What is the type of flags?",
      code: `const flags = [true, false];`,
      options: ["boolean[]", "[boolean, boolean]", "true[]", "any[]"],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "An array literal with two booleans infers boolean[]. The length is not fixed, so it is not a tuple.",
      whyWrong: [
        {
          option: "[boolean, boolean]",
          reason: "That is a tuple type. Inference produces an array unless you annotate a tuple.",
        },
        {
          option: "true[]",
          reason: "The array contains false as well, so the element type widens to boolean.",
        },
        {
          option: "any[]",
          reason: "Inference does not reach for any; the values are clearly booleans.",
        },
      ],
    },
    {
      id: "arrays-2",
      kind: "spot-error",
      prompt: "What does the compiler report for this array?",
      code: `const scores: number[] = [90, "85"];`,
      options: [
        "Type 'string' is not assignable to type 'number'.",
        "Type 'number' is not assignable to type 'string'.",
        "Tuple type '[number, string]' is not assignable.",
        "No error: the array widens to (string | number)[].",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "The annotation fixes the element type as number. One string is enough to fail the whole literal.",
      whyWrong: [
        {
          option: "Type 'number' is not assignable to type 'string'.",
          reason: "The annotation is number[], and the offending value is the string.",
        },
        {
          option: "Tuple type '[number, string]' is not assignable.",
          reason: "This is an array annotation, not a tuple.",
        },
        {
          option: "No error: the array widens to (string | number)[].",
          reason: "An annotation prevents widening; it fixes the element type.",
        },
      ],
    },
    {
      id: "arrays-3",
      kind: "choose",
      prompt:
        "You need a 2D point that must always have exactly two numbers. Which type fits best?",
      options: [
        "[number, number]",
        "number[]",
        "Array<number>",
        "(number | number)[]",
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "A tuple encodes both the count and the position types. The other options allow any length.",
      whyWrong: [
        {
          option: "number[]",
          reason: "This allows zero, one, or ten numbers.",
        },
        {
          option: "Array<number>",
          reason: "This is the same as number[]; the length is not fixed.",
        },
        {
          option: "(number | number)[]",
          reason: "The union collapses to number, so the length is still open.",
        },
      ],
    },
  ],
  recap: [
    "Use T[] for a variable-length list and [A, B] for a fixed shape.",
    "Empty arrays need an annotation, or they start as never[].",
    "Array methods such as sort and reverse mutate in place.",
  ],
};
