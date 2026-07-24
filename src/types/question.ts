export interface Question {
    id: string;
    title: string;
    slug: string;
}

export interface Section {
    id: string;
    title: string;
    questions: Question[];
}