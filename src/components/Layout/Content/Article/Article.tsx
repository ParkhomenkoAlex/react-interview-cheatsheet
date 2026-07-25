import { Card } from "@radix-ui/themes";
import { useEffect, useState } from "react";
import useInterview from "../../../../hooks/useInterview";
import { loadMarkdown } from "../../../../utils/markdown";
import styles from "./Article.module.css";
import MarkdownRenderer from "../MarkdownRenderer/MarkdownRenderer.tsx";
import Breadcrumb from "../Breadcrumb/Breadcrumb.tsx";

const Article = () => {
    const { selectedQuestion } = useInterview();

    const [markdown, setMarkdown] = useState("");

    useEffect(() => {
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
    }, [selectedQuestion.slug]);

    return (
        <Card className={styles.container}>
            <Breadcrumb />
            <MarkdownRenderer markdown={markdown} />
        </Card>
    );
};

export default Article;