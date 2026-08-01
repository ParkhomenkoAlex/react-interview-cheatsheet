import { Button, Flex, Text } from "@radix-ui/themes";
import { ChevronDownIcon, ChevronRightIcon } from "@radix-ui/react-icons";

import type { Section } from "../../../types/question";

import SidebarQuestion from "./SidebarQuestion";
import styles from "./SidebarSection.module.css";

interface Props {
    section: Section;
    isOpen: boolean;
    onToggle: () => void;
}

const SidebarSection = ({ section, isOpen, onToggle }: Props) => {
    return (
        <Flex direction="column" gap="2">
            <Button
                variant="ghost"
                className={styles.header}
                onClick={onToggle}
                aria-expanded={isOpen}
            >
                <Flex align="center" justify="between" width="100%">
                    <Flex align="center" gap="2">
                        {isOpen ? <ChevronDownIcon /> : <ChevronRightIcon />}

                        <Text weight="medium">
                            {section.title}
                        </Text>
                    </Flex>

                    <Text size="1" color="gray">
                        {section.questions.length}
                    </Text>
                </Flex>
            </Button>

            {isOpen && (
                <Flex direction="column" gap="1" className={styles.questions}>
                    {section.questions.map((question) => (
                        <SidebarQuestion key={question.id} question={question} />
                    ))}
                </Flex>
            )}
        </Flex>
    );
};

export default SidebarSection;
