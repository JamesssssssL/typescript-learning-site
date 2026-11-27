import type { Lesson } from "@/lib/lessons";

export const declarationFiles: Lesson = {
  slug: "declaration-files",
  title: "Declaration files",
  summary: "Describe types for code the compiler cannot see, without shipping runtime code.",
  level: "advanced",
  order: 18,
  concept: [
    "A .d.ts file contains only type declarations. It tells TypeScript about JavaScript, global variables, or modules that have no types of their own, and it emits no JavaScript.",
    "Module augmentation reopens an existing module and adds members. The file must be a module — has a top-level import or export — or the declaration is treated as an ambient module instead of an addition.",
    "declare global adds types to the global scope. It only works inside a module, so pair it with export {} when the file has no imports.",
  ],
  example: {
    code: `// types/analytics.d.ts
export {};

declare global {
  interface Window {
    analytics?: { track(event: string): void };
  }
}

// elsewhere
window.analytics?.track("lesson_opened");`,
    notes: [
      "export {} makes the file a module so declare global is allowed.",
      "Everything in a .d.ts is erased at build time.",
      "A declaration must match the runtime that actually exists.",
    ],
  },
  gotchas: [
    {
      title: "Augmentation needs a module marker",
      wrong: `// types/next.d.ts
declare module "next" {
  interface NextConfig { custom?: string }
}`,
      right: `// types/next.d.ts
import "next";

declare module "next" {
  interface NextConfig { custom?: string }
}`,
      explanation:
        "Without a top-level import or export, the file is a script, so declare module creates an ambient module instead of adding to the real one.",
    },
    {
      title: "declare global only works in a module",
      wrong: `// globals.d.ts
declare global {
  interface Window { userId?: string }
}`,
      right: `// globals.d.ts
export {};

declare global {
  interface Window { userId?: string }
}`,
      explanation:
        "The compiler rejects global augmentation in a script file. export {} turns the file into a module.",
    },
    {
      title: "Declarations add no runtime value",
      wrong: `// types.d.ts
export interface User { id: string }

// app.ts
import { User } from "./types";
const user = new User();`,
      right: `// app.ts
import type { User } from "./types";
const user: User = { id: "u1" };`,
      explanation:
        "An interface exists only in the type system. Import it with import type and create the value yourself.",
    },
  ],
  playground: {
    prompt:
      "Add a third interface Config with a retries field, then add retries to the object and run it. Then remove retries and run again.",
    code: `interface Config {
  apiUrl: string;
}

interface Config {
  timeout: number;
}

const config: Config = {
  apiUrl: "/api",
  timeout: 5000,
};

console.log(config.apiUrl, config.timeout);`,
  },
  practice: [
    {
      id: "declaration-1",
      kind: "choose",
      prompt:
        "Where can declare global be used so it actually augments the global scope?",
      options: [
        "In a .d.ts file with a top-level export",
        "In any .d.ts file",
        "In a .ts file without imports",
        "In a .json file",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "Global augmentation is only legal inside a module. A top-level export (or export {}) marks the file as one.",
      whyWrong: [
        {
          option: "In any .d.ts file",
          reason: "A .d.ts with no imports or exports is a script, and declare global is rejected there.",
        },
        {
          option: "In a .ts file without imports",
          reason: "No imports means no module, so the same rule applies.",
        },
        {
          option: "In a .json file",
          reason: "JSON has no TypeScript declarations.",
        },
      ],
    },
    {
      id: "declaration-2",
      kind: "spot-error",
      prompt: "What does the compiler report for this file?",
      code: `// globals.d.ts
declare global {
  interface Window {
    userId?: string;
  }
}`,
      options: [
        "Augmentations for the global scope can only be directly nested in external modules or ambient module declarations.",
        "Cannot find name 'Window'.",
        "Duplicate identifier 'global'.",
        "No error: declare global works anywhere.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "The file has no import or export, so it is not a module. Add export {} at the top.",
      whyWrong: [
        {
          option: "Cannot find name 'Window'.",
          reason: "Window comes from lib.dom; the complaint is about the file scope.",
        },
        {
          option: "Duplicate identifier 'global'.",
          reason: "global is not being declared as a name.",
        },
        {
          option: "No error: declare global works anywhere.",
          reason: "It is restricted to modules.",
        },
      ],
    },
    {
      id: "declaration-3",
      kind: "choose",
      prompt: "How do you add a member to an existing module's types?",
      options: [
        `import "next"; declare module "next" { interface NextConfig { custom?: string } }`,
        `declare module "next" { interface NextConfig { custom?: string } }`,
        `namespace next { interface NextConfig { custom?: string } }`,
        `type next = { NextConfig: { custom?: string } }`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The import marks the file as a module, so declare module \"next\" augments rather than replaces the module.",
      whyWrong: [
        {
          option: `declare module "next" { interface NextConfig { custom?: string } }`,
          reason: "Without the import, this declares a new ambient module in a script file.",
        },
        {
          option: `namespace next { interface NextConfig { custom?: string } }`,
          reason: "That creates a local namespace, not an augmentation of the package.",
        },
        {
          option: `type next = { NextConfig: { custom?: string } }`,
          reason: "A type alias does not merge with the module's existing types.",
        },
      ],
    },
  ],
  recap: [
    "A .d.ts file declares types and emits no JavaScript.",
    "Module augmentation requires a top-level import or export.",
    "declare global works only inside a module; add export {} if needed.",
  ],
};
