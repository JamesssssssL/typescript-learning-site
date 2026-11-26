import type { Lesson } from "@/lib/lessons";

export const functions: Lesson = {
  slug: "functions",
  title: "Functions",
  summary: "Annotate the inputs, trust the inferred output, and catch missing returns.",
  level: "beginner",
  order: 6,
  concept: [
    "Function parameters need annotations because there is no value to infer from. Return types are inferred, but you can state them as a contract.",
    "Optional and default parameters come after required ones. Rest parameters collect the remaining arguments into an array.",
  ],
  example: {
    code: `function greet(name: string, greeting = "Hello"): string {
  return \`\${greeting}, \${name}\`;
}

const sum = (...values: number[]): number =>
  values.reduce((total, value) => total + value, 0);`,
    notes: [
      "A default parameter is optional at the call site and gets its type from the default.",
      "Arrow functions follow the same rules as function declarations.",
      "Annotating the return type turns a missing return into a compile error.",
    ],
  },
  gotchas: [
    {
      title: "Required parameters cannot follow optional ones",
      wrong: `function greet(name?: string, greeting: string) {}`,
      right: `function greet(greeting: string, name?: string) {}`,
      explanation:
        "Once a parameter is optional, every later parameter must also be optional or have a default.",
    },
    {
      title: "The default and the annotation must agree",
      wrong: `function retry(times: string = 3) {}`,
      right: `function retry(times: number = 3) {}`,
      explanation:
        "The default value is checked against the annotation. 3 is not a string.",
    },
    {
      title: "A missing return is silent until you annotate",
      wrong: `function double(value: number) {
  value * 2; // returns undefined
}`,
      right: `function double(value: number): number {
  return value * 2;
}`,
      explanation:
        "Without a return statement the function returns undefined. The return annotation makes the compiler catch it.",
    },
  ],
  playground: {
    prompt:
      "Remove the return from double and run it. Then add a required parameter after an optional one and read the error.",
    code: `function greet(name: string, greeting = "Hello"): string {
  return \`\${greeting}, \${name}\`;
}

function sum(...values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

console.log(greet("Ada"));
console.log(sum(1, 2, 3));`,
  },
  practice: [
    {
      id: "functions-1",
      kind: "predict-type",
      prompt: "What is the return type of greet?",
      code: `function greet(name: string) {
  return "Hi " + name;
}`,
      options: ["string", "void", "any", "unknown"],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "TypeScript infers the return type from the returned expression, which is a string.",
      whyWrong: [
        {
          option: "void",
          reason: "The function returns a value, so it is not void.",
        },
        {
          option: "any",
          reason: "The expression is clearly a string, so no any is involved.",
        },
        {
          option: "unknown",
          reason: "unknown would force every caller to narrow a known string.",
        },
      ],
    },
    {
      id: "functions-2",
      kind: "spot-error",
      prompt: "What does the compiler report for this signature?",
      code: `function greet(name?: string, greeting: string) {}`,
      options: [
        "A required parameter cannot follow an optional parameter.",
        "Parameter 'greeting' implicitly has an 'any' type.",
        "An optional parameter must have a default value.",
        "No error: both parameters are optional.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "Optional parameters must come last. Swap the order, or give greeting a default.",
      whyWrong: [
        {
          option: "Parameter 'greeting' implicitly has an 'any' type.",
          reason: "greeting is explicitly annotated as string.",
        },
        {
          option: "An optional parameter must have a default value.",
          reason: "Optional and default are different features; a default is not required.",
        },
        {
          option: "No error: both parameters are optional.",
          reason: "Only name is optional. greeting is required.",
        },
      ],
    },
    {
      id: "functions-3",
      kind: "fix",
      prompt: "Which version actually returns a number?",
      code: `function double(value: number) {
  value * 2;
}`,
      options: [
        `function double(value: number): number {
  return value * 2;
}`,
        `function double(value: number) {
  value * 2;
}`,
        `function double(value: number): void {
  return value * 2;
}`,
        `function double(value: number) {
  return;
}`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The function needs a return statement and a return type that matches the value.",
      whyWrong: [
        {
          option: `function double(value: number) {
  value * 2;
}`,
          reason: "The expression is evaluated and thrown away; the function returns undefined.",
        },
        {
          option: `function double(value: number): void {
  return value * 2;
}`,
          reason: "A void function cannot return a number.",
        },
        {
          option: `function double(value: number) {
  return;
}`,
          reason: "A bare return still returns undefined.",
        },
      ],
    },
  ],
  recap: [
    "Annotate parameters; infer or state return types deliberately.",
    "Optional and default parameters go after required ones.",
    "Annotate the return type to catch a missing return.",
  ],
};
