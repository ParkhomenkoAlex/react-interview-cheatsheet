import ReactMarkdown from "react-markdown";
import styles from "./MarkdownRenderer.module.css";

interface Props {
    markdown: string;
}

const MarkdownRenderer = ({ markdown }: Props) => {
    return (
        <div className={styles.markdown}>
            <ReactMarkdown>
                {markdown}
            </ReactMarkdown>
        </div>
    );
};

export default MarkdownRenderer;