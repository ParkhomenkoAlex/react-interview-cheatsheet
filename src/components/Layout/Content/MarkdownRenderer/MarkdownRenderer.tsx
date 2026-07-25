import ReactMarkdown from "react-markdown";
import styles from "./MarkdownRenderer.module.css";
import CodeBlock from "./CodeBlock.tsx";
import remarkGfm from "remark-gfm";

interface Props {
    markdown: string;
}

const MarkdownRenderer = ({ markdown }: Props) => {
    return (
        <div className={styles.markdown}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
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