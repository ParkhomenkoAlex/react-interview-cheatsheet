import { Flex, Heading } from "@radix-ui/themes";

import type { Section } from "../../../types/question";

import SidebarQuestion from "./SidebarQuestion";

import styles from "./SidebarSection.module.css";

interface Props {
    section: Section;
}

const SidebarSection = ({ section }: Props) => {
    return (
        <Flex
            direction="column"
            gap="2"
            className={styles.section}
        >
            <Heading
                size="3"
                className={styles.title}
            >
                {section.title}
            </Heading>

            <Flex
                direction="column"
                gap="1"
            >
                {section.questions.map((question) => (
                    <SidebarQuestion
                        key={question.id}
                        question={question}
                    />
                ))}
            </Flex>
        </Flex>
    );
};

export default SidebarSection;