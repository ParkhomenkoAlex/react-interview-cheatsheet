import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import useInterview from "../../../../hooks/useInterview";
import styles from "./Article.module.css";

const Article = () => {
    const { selectedQuestion } = useInterview();

    return (
        <Card className={styles.container}>
            <Flex direction="column" gap="4">
                <Heading>{selectedQuestion.title}</Heading>

                <Text color="gray">
                    {selectedQuestion.slug}
                </Text>
            </Flex>
        </Card>
    );
};

export default Article;