import { Card, Text } from "@radix-ui/themes";
import { useEffect, useState } from "react";
import useInterview from "../../../../hooks/useInterview";
import { loadMarkdown } from "../../../../utils/markdown";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import MarkdownRenderer from "../MarkdownRenderer/MarkdownRenderer";
import styles from "./Article.module.css";

type ArticleState =
    | { slug: string; status: "ready"; markdown: string }
    | { slug: string; status: "error" };

const Article = () => {
    const { selectedQuestion } = useInterview();
    const [articleState, setArticleState] = useState<ArticleState | null>(null);

    useEffect(() => {
        if (!selectedQuestion) {
            return;
        }

        let isCurrentRequest = true;

        const loadArticle = async () => {
            try {
                const article = await loadMarkdown(selectedQuestion.slug);
                if (isCurrentRequest) {
                    setArticleState({
                        slug: selectedQuestion.slug,
                        status: "ready",
                        markdown: article,
                    });
                }
            } catch (error) {
                console.error(error);
                if (isCurrentRequest) {
                    setArticleState({
                        slug: selectedQuestion.slug,
                        status: "error",
                    });
                }
            }
        };

        void loadArticle();

        return () => {
            isCurrentRequest = false;
        };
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

    const isLoading = articleState?.slug !== selectedQuestion.slug;
    const hasError =
        articleState?.slug === selectedQuestion.slug &&
        articleState.status === "error";

    return (
        <Card className={styles.container}>
            <Breadcrumb />
            {isLoading && (
                <Text color="gray" size="3" role="status">
                    Loading article…
                </Text>
            )}

            {hasError && (
                <Text color="red" size="3" role="alert">
                    The article could not be loaded. Please try another topic.
                </Text>
            )}

            {articleState?.slug === selectedQuestion.slug &&
                articleState.status === "ready" && (
                <MarkdownRenderer markdown={articleState.markdown} />
            )}
        </Card>
    );
};

export default Article;
