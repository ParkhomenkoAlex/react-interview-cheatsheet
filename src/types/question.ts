export interface Question {
    id: string;
    title: string;
}

export interface Section {
    id: string;
    title: string;
    questions: Question[];
}