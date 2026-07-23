import { Flex, Heading, Separator } from "@radix-ui/themes";

import styles from "./Header.module.css";

const Header = () => {
    return (
        <>
            <Flex
                align="center"
                justify="between"
                px="6"
                className={styles.header}
            >
                <Heading size="6">
                    ⚛ React Interview Cheat Sheet
                </Heading>

                <Flex gap="4">
                    {/* Search */}
                    {/* Theme */}
                    {/* Favorites */}
                </Flex>
            </Flex>

            <Separator size="4" />
        </>
    );
};

export default Header;