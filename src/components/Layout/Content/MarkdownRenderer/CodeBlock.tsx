import { lazy, Suspense } from "react";

const SyntaxHighlighter = lazy(() => import("./SyntaxHighlighter"));

interface Props {
    children?: React.ReactNode;
    className?: string;
}

const CodeBlock = ({ children, className }: Props) => {
    const match = /language-([\w-]+)/.exec(className || "");

    if (!match) {
        return (
            <code className={className}>
                {children}
            </code>
        );
    }

    const code = String(children).replace(/\n$/, "");

    return (
        <Suspense fallback={<code className={className}>{code}</code>}>
            <SyntaxHighlighter language={match[1]}>{code}</SyntaxHighlighter>
        </Suspense>
    );
};

export default CodeBlock;
