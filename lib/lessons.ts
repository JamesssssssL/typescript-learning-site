import { aliasesAndInterfaces } from "@/content/lessons/aliases-and-interfaces";
import { anyUnknownNever } from "@/content/lessons/any-unknown-never";
import { arraysAndTuples } from "@/content/lessons/arrays-and-tuples";
import { brandedTypes } from "@/content/lessons/branded-types";
import { conditionalTypes } from "@/content/lessons/conditional-types";
import { declarationFiles } from "@/content/lessons/declaration-files";
import { functions } from "@/content/lessons/functions";
import { generics } from "@/content/lessons/generics";
import { inferenceAndAnnotations } from "@/content/lessons/inference-and-annotations";
import { keyofAndIndexedAccess } from "@/content/lessons/keyof-and-indexed-access";
import { mappedTypes } from "@/content/lessons/mapped-types";
import { objectsAndOptionalProperties } from "@/content/lessons/objects-and-optional-properties";
import { primitiveTypes } from "@/content/lessons/primitive-types";
import { recursiveTypes } from "@/content/lessons/recursive-types";
import { satisfiesOperator } from "@/content/lessons/satisfies";
import { templateLiteralTypes } from "@/content/lessons/template-literal-types";
import { typeGuards } from "@/content/lessons/type-guards";
import { unionsAndNarrowing } from "@/content/lessons/unions-and-narrowing";
import { utilityTypes } from "@/content/lessons/utility-types";

export type LessonLevel = "beginner" | "intermediate" | "advanced";

export type QuestionKind =
  | "predict-type"
  | "spot-error"
  | "fix"
  | "write-type"
  | "choose"
  | "boundary";

export type OptionFormat = "code" | "text";

export type PracticeQuestion = {
  id: string;
  kind: QuestionKind;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  optionFormat: OptionFormat;
  explanation: string;
  whyWrong?: { option: string; reason: string }[];
};

export type Gotcha = {
  title: string;
  wrong: string;
  right: string;
  explanation: string;
};

export type PlaygroundTask = {
  prompt: string;
  code: string;
};

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  level: LessonLevel;
  order: number;
  concept: string[];
  example: { code: string; notes: string[] };
  gotchas: Gotcha[];
  playground: PlaygroundTask;
  practice: PracticeQuestion[];
  recap: string[];
};

const lessons: readonly Lesson[] = [
  primitiveTypes,
  inferenceAndAnnotations,
  arraysAndTuples,
  objectsAndOptionalProperties,
  unionsAndNarrowing,
  functions,
  anyUnknownNever,
  aliasesAndInterfaces,
  generics,
  typeGuards,
  keyofAndIndexedAccess,
  utilityTypes,
  mappedTypes,
  satisfiesOperator,
  conditionalTypes,
  templateLiteralTypes,
  recursiveTypes,
  declarationFiles,
  brandedTypes,
].sort((a, b) => a.order - b.order);

export function getAllLessons(): readonly Lesson[] {
  return lessons;
}

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getLessonPosition(slug: string): number {
  return lessons.findIndex((lesson) => lesson.slug === slug) + 1;
}

export function getNextLesson(slug: string): Lesson | undefined {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return index === -1 ? undefined : lessons[index + 1];
}
