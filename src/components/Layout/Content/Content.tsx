import { Box, Heading, Text } from "@radix-ui/themes";

import styles from "./Content.module.css";
import useInterview from "../../../hooks/useInterview.ts";

const Content = () => {
    const { selectedQuestion } = useInterview();

    return (
        <Box className={styles.content}>
            <Heading size="8" mb="4">
                {selectedQuestion.title}
            </Heading>

            <Text size="4" color="gray">
                Здесь скоро появится красивая статья с форматированием,
                списками, подсветкой кода и примерами.
            </Text>
        </Box>
    );
};

export default Content;