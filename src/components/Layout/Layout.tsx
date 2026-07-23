import { Flex } from "@radix-ui/themes";

import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";
import Content from "./Content/Content";

import styles from "./Layout.module.css";

const Layout = () => {
    return (
        <Flex direction="column" className={styles.container}>
            <Header />

            <Flex className={styles.main}>
                <Sidebar />
                <Content />
            </Flex>
        </Flex>
    );
};

export default Layout;