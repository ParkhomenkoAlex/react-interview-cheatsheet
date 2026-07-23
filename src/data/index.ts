import { reactQuestions } from "./react";
import { javascriptQuestions } from "./javascript";
import { typescriptQuestions } from "./typescript";

import type { Question, Section } from "../types/question";

export const sections: Section[] = [
    {
        id: "react",
        title: "React",
        questions: reactQuestions,
    },
    {
        id: "javascript",
        title: "JavaScript",
        questions: javascriptQuestions,
    },
    {
        id: "typescript",
        title: "TypeScript",
        questions: typescriptQuestions,
    },
];

export const questions: Question[] = sections.flatMap(
    (section) => section.questions
);