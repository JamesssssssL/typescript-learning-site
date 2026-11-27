import type { Lesson } from "@/lib/lessons";

export const typeGuards: Lesson = {
  slug: "type-guards",
  title: "Type guards",
  summary: "Teach the compiler a check it cannot work out on its own.",
  level: "intermediate",
  order: 10,
  concept: [
    "A type guard is a function that returns a predicate: value is SomeType. When the call is used in an if, TypeScript narrows the argument for that branch.",
    "The body does a normal runtime check — typeof, in, instanceof, or a property test — and the predicate tells the compiler what that check proved.",
    "Guards keep narrowing logic in one named place instead of repeating casts at every call site.",
  ],
  example: {
    code: `type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}

function move(pet: Fish | Bird) {
  if (isFish(pet)) return pet.swim();
  return pet.fly();
}`,
    notes: [
      "pet is Fish is the return type, not a boolean annotation.",
      "The guard narrows in both branches: else is Bird.",
      "instanceof works too, but it needs a class or constructor at runtime.",
    ],
  },
  gotchas: [
    {
      title: "boolean does not narrow",
      wrong: `function isFish(pet: Fish | Bird): boolean {
  return "swim" in pet;
}`,
      right: `function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}`,
      explanation:
        "A boolean return is just a value. The pet is Fish predicate is what narrows the argument at the call site.",
    },
    {
      title: "instanceof needs a runtime value",
      wrong: `interface Fish { swim: () => void }
if (pet instanceof Fish) {}`,
      right: `interface Fish { swim: () => void }
if ("swim" in pet) {}`,
      explanation:
        "An interface disappears at compile time, so instanceof has no constructor to check. Use a class or an in check.",
    },
    {
      title: "A guard must tell the truth",
      wrong: `function isFish(pet: Fish | Bird): pet is Fish {
  return true;
}`,
      right: `function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}`,
      explanation:
        "TypeScript trusts your predicate. A guard that returns true for everything moves the crash from compile time to runtime.",
    },
  ],
  playground: {
    prompt:
      "Change the guard to return boolean and run it. Then change the body to return true and call a bird through the fish branch.",
    code: `type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}

const pets: (Fish | Bird)[] = [
  { swim: () => console.log("splash") },
  { fly: () => console.log("flap") },
];

for (const pet of pets) {
  if (isFish(pet)) pet.swim();
  else pet.fly();
}`,
  },
  practice: [
    {
      id: "guards-1",
      kind: "predict-type",
      prompt: "Inside the if branch, what is the type of pet?",
      code: `type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}

function move(pet: Fish | Bird) {
  if (isFish(pet)) {
    // type of pet here?
  }
}`,
      options: ["Fish | Bird", "Fish", "Bird", "unknown"],
      correctIndex: 1,
      optionFormat: "code",
      explanation:
        "The predicate pet is Fish narrows the argument to Fish inside the guarded branch.",
      whyWrong: [
        {
          option: "Fish | Bird",
          reason: "The guard removes Bird for this branch.",
        },
        {
          option: "Bird",
          reason: "Bird is the type of the else branch, not the if branch.",
        },
        {
          option: "unknown",
          reason: "The parameter starts as a known union, not unknown.",
        },
      ],
    },
    {
      id: "guards-2",
      kind: "spot-error",
      prompt: "What does the compiler report on the call?",
      code: `function isString(value: unknown): boolean {
  return typeof value === "string";
}

function upper(value: unknown) {
  if (isString(value)) return value.toUpperCase();
  return "";
}`,
      options: [
        "Property 'toUpperCase' does not exist on type 'unknown'.",
        "Type 'unknown' is not assignable to type 'boolean'.",
        "Cannot find name 'isString'.",
        "No error: the boolean check narrows value.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "A boolean return does not narrow. Change the signature to value is string to let the if branch call string methods.",
      whyWrong: [
        {
          option: "Type 'unknown' is not assignable to type 'boolean'.",
          reason: "The guard returns a boolean correctly; the problem is at the call site.",
        },
        {
          option: "Cannot find name 'isString'.",
          reason: "isString is declared just above.",
        },
        {
          option: "No error: the boolean check narrows value.",
          reason: "Only a predicate return type narrows; boolean does not.",
        },
      ],
    },
    {
      id: "guards-3",
      kind: "choose",
      prompt: "Which signature is a real user-defined type guard?",
      options: [
        `function isFish(pet: Fish | Bird): pet is Fish`,
        `function isFish(pet: Fish | Bird): boolean`,
        `const isFish = (pet: Fish | Bird): Fish => pet`,
        `function isFish(pet: Fish): typeof Fish`,
      ],
      correctIndex: 0,
      optionFormat: "code",
      explanation:
        "The `parameter is Type` return form is the predicate syntax TypeScript uses to narrow.",
      whyWrong: [
        {
          option: `function isFish(pet: Fish | Bird): boolean`,
          reason: "boolean is a plain value and never narrows the argument.",
        },
        {
          option: `const isFish = (pet: Fish | Bird): Fish => pet`,
          reason: "Returning Fish does not narrow the input; the function still has to return a fish.",
        },
        {
          option: `function isFish(pet: Fish): typeof Fish`,
          reason: "typeof Fish is not valid here, and it does not predicate on pet.",
        },
      ],
    },
  ],
  recap: [
    "A type guard returns value is Type, not boolean.",
    "The body performs the real runtime check; the predicate reports what it proved.",
    "TypeScript trusts the guard, so keep it honest.",
  ],
};
