import { Card, Text } from "@radix-ui/themes";
import { useEffect, useState } from "react";
import useInterview from "../../../../hooks/useInterview";
import { loadMarkdown } from "../../../../utils/markdown";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import MarkdownRenderer from "../MarkdownRenderer/MarkdownRenderer";
import styles from "./Article.module.css";

const Article = () => {
    const { selectedQuestion } = useInterview();
    const [markdown, setMarkdown] = useState("");

    useEffect(() => {
        if (!selectedQuestion) {
            return;
        }

        const loadArticle = async () => {
            try {
                const article = await loadMarkdown(selectedQuestion.slug);
                setMarkdown(article);
            } catch (error) {
                console.error(error);
                setMarkdown("# Article not found");
            }
        };

        void loadArticle();
    }, [selectedQuestion]);

    if (!selectedQuestion) {
        return (
            <Card className={styles.container}>
                <Text color="gray" size="3">
                    Select a topic from the sidebar.
                </Text>
            </Card>
        );
    }

    return (
        <Card className={styles.container}>
            <Breadcrumb />
            <MarkdownRenderer markdown={markdown} />
        </Card>
    );
};

export default Article;