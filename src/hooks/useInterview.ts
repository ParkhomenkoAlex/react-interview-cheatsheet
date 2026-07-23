import { useContext } from "react";

import { InterviewContext } from "../context/InterviewContext";

const useInterview = () => {
    const context = useContext(InterviewContext);

    if (!context) {
        throw new Error(
            "useInterview must be used inside InterviewProvider"
        );
    }

    return context;
};

export default useInterview;