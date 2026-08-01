export const markdownModules = import.meta.glob<string>("../content/**/*.md", {
    query: "?raw",
    import: "default",
});

export const loadMarkdown = async (slug: string): Promise<string> => {
    const path = `../content/${slug}.md`;

    const loader = markdownModules[path];

    if (!loader) {
        throw new Error(`Markdown not found: ${slug}`);
    }

    const markdown = await loader();

    return markdown;
};
