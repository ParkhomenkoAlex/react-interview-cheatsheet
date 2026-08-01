import { Box, Flex, Heading, Text, TextField } from "@radix-ui/themes";
import { useMemo, useState } from "react";

import SidebarSection from "./SidebarSection";

import styles from "./Sidebar.module.css";
import useInterview from "../../../hooks/useInterview";

const Sidebar = () => {
    const { sections } = useInterview();

    const [openedSectionIds, setOpenedSectionIds] = useState<string[]>([]);
    const [search, setSearch] = useState("");
    const isSearching = search.trim().length > 0;

    const handleToggle = (sectionId: string) => {
        setOpenedSectionIds((prev) => {
            if (prev.includes(sectionId)) {
                return prev.filter((id) => id !== sectionId);
            }

            return [...prev, sectionId];
        });
    };

    const filteredSections = useMemo(() => {
        if (!search.trim()) {
            return sections;
        }

        const query = search.toLowerCase();

        return sections
            .map((section) => ({
                ...section,
                questions: section.questions.filter((question) =>
                    question.title.toLowerCase().includes(query)
                ),
            }))
            .filter((section) => section.questions.length > 0);
    }, [sections, search]);

    return (
        <Box className={styles.sidebar}>
            <Heading size="4" mb="4">
                Topics
            </Heading>

            <TextField.Root
                aria-label="Search topics"
                placeholder="Search topics..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                mb="5"
            />

            <Flex direction="column" gap="5">
                {filteredSections.map((section) => (
                    <SidebarSection
                        key={section.id}
                        section={section}
                        isOpen={
                            isSearching
                                ? true
                                : openedSectionIds.includes(section.id)
                        }
                        onToggle={() => handleToggle(section.id)}
                    />
                ))}

                {isSearching && filteredSections.length === 0 && (
                    <Text color="gray" size="2">
                        No topics found.
                    </Text>
                )}
            </Flex>
        </Box>
    );
};

export default Sidebar;
