import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface Props {
    children?: React.ReactNode;
    className?: string;
}

const CodeBlock = ({ children, className }: Props) => {
    const match = /language-(\w+)/.exec(className || "");

    if (!match) {
        return (
            <code className={className}>
                {children}
            </code>
        );
    }

    return (
        <SyntaxHighlighter
            style={oneDark}
            language={match[1]}
            PreTag="div"
        >
            {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
    );
};

export default CodeBlock;