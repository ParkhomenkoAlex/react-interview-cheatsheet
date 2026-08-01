import { Button, Flex } from "@radix-ui/themes";
import useInterview from "../../../hooks/useInterview";
import type { Question } from "../../../types/question";
import styles from "./SidebarQuestion.module.css";

interface Props {
    question: Question;
}

const SidebarQuestion = ({ question }: Props) => {
    const { selectedQuestion, setSelectedQuestion } = useInterview();

    const isSelected = selectedQuestion?.id === question.id;

    const buttonClassName = isSelected
        ? `${styles.button} ${styles.active}`
        : styles.button;

    const indicatorClass = isSelected
        ? `${styles.indicator} ${styles.indicatorActive}`
        : styles.indicator;

    const titleClass = isSelected
        ? `${styles.title} ${styles.titleActive}`
        : styles.title;

    const handleClick = () => {
        setSelectedQuestion(question);
    };

    return (
        <Button
            variant="ghost"
            className={buttonClassName}
            onClick={handleClick}
            aria-current={isSelected ? "page" : undefined}
        >
            <Flex align="center" gap="3" width="100%">
                <span className={indicatorClass} />

                <span className={titleClass}>
                    {question.title}
                </span>
            </Flex>
        </Button>
    );
};

export default SidebarQuestion;
