import type { Lesson } from "@/lib/lessons";

export const templateLiteralTypes: Lesson = {
  slug: "template-literal-types",
  title: "Template literal types",
  summary: "Build new string types by filling in a pattern.",
  level: "advanced",
  order: 16,
  concept: [
    "A template literal type uses the same syntax as a template string, but it produces a type. \`user-\${string}\` means any string that starts with user-.",
    "When the placeholders are unions, the result is every combination. \`\${A}-\${B}\` with two unions expands to their cartesian product.",
    "The built-in helpers Uppercase, Lowercase, Capitalize, and Uncapitalize transform string literal types, which makes patterns such as handler names easy to generate.",
  ],
  example: {
    code: `type Gesture = "click" | "focus";
type HandlerName = \`on\${Capitalize<Gesture>}\`;
// "onClick" | "onFocus"

type CssSize = \`\${number}px\` | \`\${number}rem\`;
const width: CssSize = "12px";

type DataKey = \`data-\${string}\`;
const id = "data-user-id" satisfies DataKey;`,
    notes: [
      "Capitalize only accepts string literal types.",
      "Unions inside the braces expand automatically.",
      "The type constrains the string; it does not validate at runtime.",
    ],
  },
  gotchas: [
    {
      title: "Capitalize needs a string, not any key",
      wrong: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<K>}\`]: () => T[K];
};`,
      right: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};`,
      explanation:
        "keyof T can include number or symbol keys. Capitalize<string & K> keeps only the string case.",
    },
    {
      title: "The literal prefix is part of the type",
      wrong: `type Id = \`user-\${string}\`;
const id: Id = "admin";`,
      right: `type Id = \`user-\${string}\`;
const id: Id = "user-42";`,
      explanation:
        "A value must contain the fixed text. A plain string that lacks user- is rejected.",
    },
    {
      title: "Types do not exist at runtime",
      wrong: `function isUserId(id: string) {
  return id instanceof \`user-\${string}\`; // not a value
}`,
      right: `function isUserId(id: string) {
  return id.startsWith("user-");
}`,
      explanation:
        "Template literal types are erased. Use startsWith, a regex, or a real check at runtime.",
    },
  ],
  playground: {
    prompt:
      "Add a blur event to the union, then change the constant to \"onclick\" and run it to see the case requirement.",
    code: `type Gesture = "click" | "focus";
type HandlerName = \`on\${Capitalize<Gesture>}\`;

const handler: HandlerName = "onClick";
console.log(handler);
// const bad: HandlerName = "onclick"; // uncomment and run`,
  },
  practice: [
    {
      id: "template-1",
      kind: "predict-type",
      prompt: "What is the type of T?",
      code: `type T = \`id-\${1 | 2}\`;`,
      options: [
        `"id-1" | "id-2"`,
        `"id-" | 1 | 2`,
        "string",
        `\`id-\${number}\``,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The union in the placeholder expands into one literal for each member.",
      whyWrong: [
        {
          option: `"id-" | 1 | 2`,
          reason: "The placeholder is substituted before the union is formed.",
        },
        {
          option: "string",
          reason: "The literal parts are preserved, so the type stays narrow.",
        },
        {
          option: `\`id-\${number}\``,
          reason: "1 and 2 are literal members, not the general number type.",
        },
      ],
    },
    {
      id: "template-2",
      kind: "predict-type",
      prompt: "What is the type of Handlers?",
      code: `type Handlers = \`on\${Capitalize<"click" | "focus">}\`;`,
      options: [
        `"onClick" | "onFocus"`,
        `"onclick" | "onfocus"`,
        `"onClick"`,
        "string",
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "Capitalize applies to each union member, then the on prefix is added to both.",
      whyWrong: [
        {
          option: `"onclick" | "onfocus"`,
          reason: "Capitalize uppercases the first letter of each member.",
        },
        {
          option: `"onClick"`,
          reason: "Both members of the union are kept.",
        },
        {
          option: "string",
          reason: "The literals stay literal; the type is not widened.",
        },
      ],
    },
    {
      id: "template-3",
      kind: "choose",
      prompt:
        "A value is typed as \`user-\${string}\`. How do you check a runtime string for that prefix?",
      options: [
        `value.startsWith("user-")`,
        `value instanceof \`user-\${string}\``,
        `typeof value === \`user-\${string}\``,
        `value as \`user-\${string}\``,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "Template literal types are compile-time only. startsWith performs the real runtime check.",
      whyWrong: [
        {
          option: `value instanceof \`user-\${string}\``,
          reason: "instanceof needs a constructor, and a type is not a value.",
        },
        {
          option: `typeof value === \`user-\${string}\``,
          reason: "typeof returns a broad category such as string, not a literal pattern.",
        },
        {
          option: `value as \`user-\${string}\``,
          reason: "An assertion silences the compiler without checking anything.",
        },
      ],
    },
  ],
  recap: [
    "Template literal types build string types from a pattern.",
    "Union placeholders expand into every combination.",
    "Capitalize and friends transform literal string types; add runtime checks separately.",
  ],
};
