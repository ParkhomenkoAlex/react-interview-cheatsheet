import { Box } from "@radix-ui/themes";
import Article from "./Article/Article";
import styles from "./Content.module.css";

const Content = () => {
    return (
        <Box className={styles.container}>
            <Article />
        </Box>
    );
};

export default Content;