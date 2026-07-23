import { Box, Flex, Heading } from "@radix-ui/themes";

import SidebarSection from "./SidebarSection";

import styles from "./Sidebar.module.css";
import useInterview from "../../../hooks/useInterview.ts";
import {useState} from "react";

const Sidebar = () => {
    const { sections } = useInterview();

    const [openedSectionId, setOpenedSectionId] = useState(
        sections[0].id
    );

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
                        isOpen={openedSectionId === section.id}
                        onToggle={() => setOpenedSectionId(section.id)}
                    />
                ))}
            </Flex>
        </Box>
    );
};

export default Sidebar;