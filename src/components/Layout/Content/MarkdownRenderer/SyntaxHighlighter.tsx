import { Prism } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface Props {
    language: string;
    children: string;
}

const SyntaxHighlighter = ({ language, children }: Props) => {
    return (
        <Prism style={oneDark} language={language} PreTag="div">
            {children}
        </Prism>
    );
};

export default SyntaxHighlighter;
