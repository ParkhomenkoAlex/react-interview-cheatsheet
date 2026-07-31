import { reactQuestions } from "./react";
import { javascriptQuestions } from "./javascript";
import { typescriptQuestions } from "./typescript";

import type { Question, Section } from "../types/question";
import {htmlCssQuestions} from "./htmlCss.ts";
import {browserQuestions} from "./browser.ts";
import {unsortedQuestions} from "./unsorted.ts";

export const sections: Section[] = [
    {
        id: "javascript",
        title: "JavaScript",
        questions: javascriptQuestions,
    },
    {
        id: "HTML+CSS",
        title: "HTML/CSS",
        questions: htmlCssQuestions,
    },
    {
        id: "browser",
        title: "browser",
        questions: browserQuestions,
    },
    {
        id: "typescript",
        title: "TypeScript",
        questions: typescriptQuestions,
    },
    {
        id: "react",
        title: "React",
        questions: reactQuestions,
    },
    {
        id: "unsorted",
        title: "Unsorted",
        questions: unsortedQuestions,
    },
];

export const questions: Question[] = sections.flatMap(
    (section) => section.questions
);