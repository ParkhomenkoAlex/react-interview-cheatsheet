import { Box, Flex, Heading } from "@radix-ui/themes";

import SidebarSection from "./SidebarSection";

import styles from "./Sidebar.module.css";
import useInterview from "../../../hooks/useInterview.ts";
import {useState} from "react";

const Sidebar = () => {
    const { sections } = useInterview();

    const [openedSectionIds, setOpenedSectionIds] = useState<string[]>([]);

    const handleToggle = (sectionId: string) => {
        setOpenedSectionIds((prev) => {
            if (prev.includes(sectionId)) {
                return prev.filter((id) => id !== sectionId);
            }

            return [...prev, sectionId];
        });
    };

    return (
        <Box className={styles.sidebar}>
            <Heading size="4" mb="5">
                Topics
            </Heading>

            <Flex direction="column" gap="5">
                {sections.map((section) => (
                    <SidebarSection
                        key={section.id}
                        section={section}
                        isOpen={openedSectionIds.includes(section.id)}
                        onToggle={() => handleToggle(section.id)}
                    />
                ))}
            </Flex>
        </Box>
    );
};

export default Sidebar;