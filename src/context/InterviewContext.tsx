import { createContext } from "react";

import type {Question, Section} from "../types/question";

interface InterviewContextType {
    sections: Section[];
    questions: Question[];

    selectedQuestion: Question | null;
    setSelectedQuestion: (question: Question) => void;
}

export const InterviewContext =
    createContext<InterviewContextType | null>(null);