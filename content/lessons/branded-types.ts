import type { Lesson } from "@/lib/lessons";

export const brandedTypes: Lesson = {
  slug: "branded-types",
  title: "Branded types",
  summary: "Make structurally identical strings behave like distinct types.",
  level: "advanced",
  order: 19,
  concept: [
    "TypeScript is structural: type UserId = string and type OrderId = string are the same type, so a user id can be passed where an order id is expected.",
    "A branded type intersects the base type with a marker property, usually keyed by a unique symbol. The marker never exists at runtime; it only separates the types.",
    "Brand at the boundary where a value is validated. Once inside the program, the brand travels with the value and prevents mix-ups without runtime cost.",
  ],
  example: {
    code: `declare const brand: unique symbol;

type Brand<T, B extends string> = T & { readonly [brand]: B };

type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function asUserId(value: string): UserId {
  if (!value.startsWith("u_")) throw new Error("Invalid user id");
  return value as UserId;
}

function loadUser(id: UserId) {}
loadUser(asUserId("u_1"));`,
    notes: [
      "unique symbol gives the marker a type that cannot be recreated.",
      "The marker is erased at runtime; a branded string is still a string.",
      "The cast lives in one validator, not at every call site.",
    ],
  },
  gotchas: [
    {
      title: "A plain string is not a brand",
      wrong: `type UserId = string;
function loadUser(id: UserId) {}
loadUser("order-1"); // compiles`,
      right: `type UserId = Brand<string, "UserId">;
function loadUser(id: UserId) {}
loadUser(asUserId("u_1"));`,
      explanation:
        "A string alias accepts any string. The brand adds a marker the compiler requires before the value can be passed.",
    },
    {
      title: "A cast skips validation",
      wrong: `const id = "not-an-id" as UserId;`,
      right: `function asUserId(raw: string): UserId {
  if (!raw.startsWith("u_")) throw new Error("Invalid user id");
  return raw as UserId;
}`,
      explanation:
        "The brand is a promise, not a runtime check. Validate at the boundary before you make that promise.",
    },
    {
      title: "Reused brand names merge the types",
      wrong: `type UserId = Brand<string, "Id">;
type OrderId = Brand<string, "Id">; // identical to UserId`,
      right: `type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;`,
      explanation:
        "The brand's literal is part of the type. Two types with the same marker are interchangeable.",
    },
  ],
  playground: {
    prompt:
      "Uncomment the order assignment and run it. Then change asUserId to accept values that start with o_ and see the validator reject them.",
    code: `declare const brand: unique symbol;

type Brand<T, B extends string> = T & { readonly [brand]: B };

type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function asUserId(value: string): UserId {
  return value as UserId;
}

const userId = asUserId("u_1");
console.log(userId);

// const orderId: OrderId = userId; // uncomment and run`,
  },
  practice: [
    {
      id: "brand-1",
      kind: "choose",
      prompt: "Why does a plain string not satisfy UserId?",
      options: [
        "UserId adds a unique marker property that a string does not have.",
        "UserId is a class and needs the new keyword.",
        "A string must be converted with String().",
        "Branded types disable assignment entirely.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "The intersection includes a readonly marker keyed by a unique symbol, so only a value cast or parsed into the brand qualifies.",
      whyWrong: [
        {
          option: "UserId is a class and needs the new keyword.",
          reason: "A brand is a type intersection, not a class.",
        },
        {
          option: "A string must be converted with String().",
          reason: "The value is already a string; the missing piece is the marker type.",
        },
        {
          option: "Branded types disable assignment entirely.",
          reason: "They still allow values produced by the brand's own factory.",
        },
      ],
    },
    {
      id: "brand-2",
      kind: "spot-error",
      prompt: "What happens with this assignment?",
      code: `type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "UserId">;

const userId = asUserId("u_1");
const orderId: OrderId = userId;`,
      options: [
        "No error: the two brands are identical.",
        "Type 'UserId' is not assignable to type 'OrderId'.",
        "Cannot find name 'Brand'.",
        "Type 'string' is not assignable to type 'OrderId'.",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "Both aliases use the same brand literal, so the types are structurally identical. Use distinct brand names per concept.",
      whyWrong: [
        {
          option: "Type 'UserId' is not assignable to type 'OrderId'.",
          reason: "That would happen only if the brands differed.",
        },
        {
          option: "Cannot find name 'Brand'.",
          reason: "Brand is defined above in the example.",
        },
        {
          option: "Type 'string' is not assignable to type 'OrderId'.",
          reason: "userId is already branded, not a plain string.",
        },
      ],
    },
    {
      id: "brand-3",
      kind: "choose",
      prompt: "Where should the cast to a branded type happen?",
      options: [
        "In one factory or validator at the system boundary",
        "At every call site that needs the type",
        "Inside the type alias declaration",
        "Nowhere: plain strings are always safe",
      ],
      correctIndex: 0,
      optionFormat: "text",
      explanation:
        "A single validated entry point keeps the promise honest. Scattering casts hides the unchecked values.",
      whyWrong: [
        {
          option: "At every call site that needs the type",
          reason: "Repeated casts multiply the chance of an unchecked value slipping in.",
        },
        {
          option: "Inside the type alias declaration",
          reason: "An alias cannot validate runtime input.",
        },
        {
          option: "Nowhere: plain strings are always safe",
          reason: "Plain strings are exactly the mix-up the brand prevents.",
        },
      ],
    },
  ],
  recap: [
    "Structural typing treats two string aliases as interchangeable.",
    "A brand intersects the base type with a unique marker.",
    "Validate and brand once at the boundary; brands cost nothing at runtime.",
  ],
};
