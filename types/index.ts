export type Variant = 'primary' | 'secondary' | 'link';

export interface IBoard {
    src: string;
    width: number;
    height: number;
    title: string;
    text: string;
}

export interface ICaseStudy {
    slug: string;
    title: string;
    tagline: string;
    summary: string;
    accent: string;
    badge?: string;
    facts: { label: string; value: string }[];
    problem: string;
    questions: string[];
    decisions: { title: string; text: string }[];
    cover: IBoard;
    boards: IBoard[];
    figma?: string;
    behance?: string;
}
