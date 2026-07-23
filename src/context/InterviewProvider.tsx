import {
    useMemo,
    useState,
    type ReactNode,
} from "react";

import type { Question } from "../types/question";

import { InterviewContext } from "./InterviewContext";
import {questions, sections} from "../data";

interface Props {
    children: ReactNode;
}

const InterviewProvider = ({ children }: Props) => {
    const [selectedQuestion, setSelectedQuestion] =
        useState<Question>(questions[0]);

    const value = useMemo(
        () => ({
            sections,
            questions,
            selectedQuestion,
            setSelectedQuestion,
        }),
        [selectedQuestion]
    );

    return (
        <InterviewContext.Provider value={value}>
            {children}
        </InterviewContext.Provider>
    );
};

export default InterviewProvider;