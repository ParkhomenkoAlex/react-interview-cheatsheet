import { Flex, Text } from "@radix-ui/themes";
import styles from "./Breadcrumb.module.css";
import useInterview from "../../../../hooks/useInterview.ts";

const Breadcrumb = () => {
    const { sections, selectedQuestion } = useInterview();
    
    const currentSection = sections.find((section) =>
        section.questions.some(
            (question) => question.id === selectedQuestion?.id
        )
    );

    return (
        <Flex align="center" gap="2" className={styles.container}>
            <Text className={styles.section}>
                {currentSection?.title}
            </Text>

            <Text className={styles.separator}>
                ›
            </Text>

            <Text className={styles.question}>
                {selectedQuestion?.title}
            </Text>
        </Flex>
    );
};

export default Breadcrumb;