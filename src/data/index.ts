import type { Section } from "../types/question";
import { markdownModules } from "../utils/markdown";

const contentRoot = "../content/";

const sectionTitles: Record<string, string> = {
    javascript: "JavaScript",
    "HTML+CSS": "HTML/CSS",
    browser: "Browser",
    typescript: "TypeScript",
    react: "React",
    unsorted: "Unsorted",
};

const titleFromFilename = (filename: string) =>
    filename.replace(/\.md$/, "");

export const sections: Section[] = Object.keys(markdownModules)
    .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }))
    .reduce<Section[]>((result, path) => {
        const relativePath = path.slice(contentRoot.length);
        const [sectionId, ...questionPath] = relativePath.split("/");
        const slug = relativePath.replace(/\.md$/, "");
        const question = {
            id: slug,
            title: titleFromFilename(questionPath.at(-1) ?? slug),
            slug,
        };
        const currentSection = result.find(
            (section) => section.id === sectionId
        );

        if (currentSection) {
            currentSection.questions.push(question);
            return result;
        }

        result.push({
            id: sectionId,
            title: sectionTitles[sectionId] ?? sectionId,
            questions: [question],
        });

        return result;
    }, []);
