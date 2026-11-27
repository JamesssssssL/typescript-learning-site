import type { Lesson } from "@/lib/lessons";

export const conditionalTypes: Lesson = {
  slug: "conditional-types",
  title: "Conditional types",
  summary: "Choose a type based on another type, and capture what you match.",
  level: "advanced",
  order: 15,
  concept: [
    "A conditional type reads T extends U ? X : Y: if T is assignable to U, the result is X, otherwise Y. It runs entirely at compile time.",
    "infer declares a type variable inside the extends clause and captures part of the matched type. Promise<infer U> extracts the resolved value; (infer U)[] extracts an array element.",
    "A naked type parameter distributes over unions, so each member is checked separately. Most standard utilities are built from these two ideas.",
  ],
  example: {
    code: `type ElementType<T> = T extends (infer U)[] ? U : never;
type Unwrap<T> = T extends Promise<infer U> ? Unwrap<U> : T;

type A = ElementType<string[]>;            // string
type B = Unwrap<Promise<Promise<number>>>; // number

type Result = ReturnType<typeof parse>;
function parse(input: string) {
  return input.length;
}`,
    notes: [
      "infer only appears inside the extends clause of a conditional type.",
      "Recursion is fine as long as the type stops changing.",
      "Built-ins such as Exclude, Extract, ReturnType, and Awaited work this way.",
    ],
  },
  gotchas: [
    {
      title: "A naked T distributes over unions",
      wrong: `type IsString<T> = T extends string ? true : false;
type R = IsString<"a" | 1>; // boolean`,
      right: `type IsString<T> = [T] extends [string] ? true : false;
type R = IsString<"a" | 1>; // false`,
      explanation:
        "The union is checked member by member, producing true | false. Wrapping both sides in tuples tests the whole union at once.",
    },
    {
      title: "infer cannot live on its own",
      wrong: `type Value<T> = infer U;`,
      right: `type Value<T> = T extends infer U ? U : never;`,
      explanation:
        "infer introduces a variable only while matching inside an extends clause.",
    },
    {
      title: "never short-circuits to never",
      wrong: `type IsString<T> = T extends string ? true : false;
type R = IsString<never>; // never, not false`,
      right: `type IsString<T> = [T] extends [string] ? true : false;
type R = IsString<never>; // false`,
      explanation:
        "An empty union has no members to distribute over, so the result is never. Tuple wrapping treats never as one type.",
    },
  ],
  playground: {
    prompt:
      "Wrap number in another Promise and run it. Then make Unwrap return the element type of an array as well.",
    code: `type Unwrap<T> = T extends Promise<infer U> ? Unwrap<U> : T;
type ElementType<T> = T extends (infer U)[] ? U : never;

type A = Unwrap<Promise<Promise<number>>>;
type B = ElementType<string[]>;

const a: A = 42;
const b: B = "hello";

console.log(a, b);`,
  },
  practice: [
    {
      id: "conditional-1",
      kind: "predict-type",
      prompt: "What is the type of R?",
      code: `type IsString<T> = T extends string ? true : false;
type R = IsString<"a" | 1>;`,
      options: ["true", "false", "boolean", "never"],
      correctIndex: 2,
      optionFormat: "code",
      explanation:
        "The conditional distributes: \"a\" gives true and 1 gives false, so the result is true | false, which is boolean.",
      whyWrong: [
        {
          option: "true",
          reason: "Only the string member produces true.",
        },
        {
          option: "false",
          reason: "Only the number member produces false.",
        },
        {
          option: "never",
          reason: "never appears for an empty union, not a mixed one.",
        },
      ],
    },
    {
      id: "conditional-2",
      kind: "predict-type",
      prompt: "What is the type of R?",
      code: `type R = Promise<number> extends Promise<infer U> ? U : never;`,
      options: ["Promise<number>", "number", "unknown", "never"],
      correctIndex: 1,
      optionFormat: "code",
      explanation:
        "Promise<number> matches Promise<infer U>, so U captures the resolved type, number.",
      whyWrong: [
        {
          option: "Promise<number>",
          reason: "The conditional returns U, not the whole promise.",
        },
        {
          option: "unknown",
          reason: "infer captures the concrete type inside the promise.",
        },
        {
          option: "never",
          reason: "The match succeeds, so the true branch runs.",
        },
      ],
    },
    {
      id: "conditional-3",
      kind: "spot-error",
      prompt: "What does the compiler report for this alias?",
      code: `type R = ReturnType<string>;`,
      options: [
        "Type 'string' does not satisfy the constraint '(...args: any) => any'.",
        "Type 'string' is not assignable to type 'ReturnType'.",
        "Cannot find name 'ReturnType'.",
        "No error: ReturnType accepts any type.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "ReturnType is a conditional type over function types. string is not callable, so it cannot match the constraint.",
      whyWrong: [
        {
          option: "Type 'string' is not assignable to type 'ReturnType'.",
          reason: "The argument is being checked against the utility's constraint.",
        },
        {
          option: "Cannot find name 'ReturnType'.",
          reason: "ReturnType is a built-in utility type.",
        },
        {
          option: "No error: ReturnType accepts any type.",
          reason: "It only accepts function types.",
        },
      ],
    },
  ],
  recap: [
    "T extends U ? X : Y picks a type at compile time.",
    "infer captures a piece of the matched type.",
    "Wrap a naked parameter in tuples to stop union distribution.",
  ],
};
