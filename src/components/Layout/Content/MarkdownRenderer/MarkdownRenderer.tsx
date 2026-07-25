import ReactMarkdown from "react-markdown";
import styles from "./MarkdownRenderer.module.css";
import CodeBlock from "./CodeBlock.tsx";

interface Props {
    markdown: string;
}

const MarkdownRenderer = ({ markdown }: Props) => {
    return (
        <div className={styles.markdown}>
            <ReactMarkdown
                components={{
                    code: CodeBlock,
                }}
            >
                {markdown}
            </ReactMarkdown>
        </div>
    );
};

export default MarkdownRenderer;