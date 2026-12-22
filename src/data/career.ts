// To add a role: add it to `roles`.
// To add a category: add it to CategoryId and `categories`, and give it a planet in
// src/solar-system/planets.ts.

export type CategoryId = "software" | "leadership" | "education" | "military";

export interface Category {
    id: CategoryId;
    label: string;
    /** Used in the menu on small screens. */
    shortLabel: string;
}

export interface Role {
    category: CategoryId;
    title: string;
    org: string;
    period: string;
    text?: string;
    /** Languages used. The buttons in the tech stack look for these. */
    stack?: string[];
    /** Short name, shown when a language is chosen in the tech stack. */
    short?: string;
    /** Earlier roles in the same place, newest first. */
    before?: { title: string; period: string; text?: string }[];
    size?: "big" | "small";
}

export const categories: Category[] = [
    { id: "software", label: "Software engineering", shortLabel: "Software" },
    { id: "leadership", label: "Leadership", shortLabel: "Leadership" },
    { id: "education", label: "Education", shortLabel: "Education" },
    { id: "military", label: "Military service", shortLabel: "Military" },
];

export function categoryName(id: CategoryId) {
    return categories.find((category) => category.id === id)!.label;
}

export const roles: Role[] = [
    {
        category: "software",
        title: "Software Engineer Apprentice",
        org: "Ardoq, part-time",
        period: "Aug 2026 – now",
        text: "Sole developer of a permission-aware sharing agent. It turns a five-step manual flow into a single chat request, and I own it across frontend, backend and AI.",
        stack: ["TypeScript", "Clojure", "Python"],
        short: "Apprentice at Ardoq",
        size: "big",
    },
    {
        category: "software",
        title: "Software Engineer Intern",
        org: "Ardoq",
        period: "Jun – Aug 2026",
        text: "Built “Import with AI” in a team of six: a multi-agent pipeline that generates knowledge graphs from PDF and DOCX files. Proof of concept.",
        stack: ["Clojure", "Python"],
        short: "Intern at Ardoq",
        size: "big",
    },
    {
        category: "leadership",
        title: "Head of Business Committee",
        org: "echo, the computer science student organization",
        period: "Nov 2025 – Nov 2026",
        text: "Led 16 volunteers connecting computer science students with companies. We hosted 20+ company presentations and took 50 students on a three-day trip to Oslo. I owned company relationships and contracts.",
        before: [
            {
                title: "Board Member, Finance",
                period: "Jan – Nov 2025",
                text: "Managed the committee’s budget and accounts",
            },
            { title: "Board Member", period: "Aug 2024 – Jan 2025" },
        ],
        size: "big",
    },
    {
        category: "education",
        title: "Integrated M.Sc. in Data Science",
        org: "University of Bergen",
        period: "Aug 2023 – May 2028",
        text: "Algorithms and data structures, machine learning, systems development, optimization and linear algebra.",
        size: "big",
    },
    {
        category: "education",
        title: "Teaching Assistant, Introduction to Programming",
        org: "University of Bergen",
        period: "Aug 2024 – Dec 2025",
        text: "Weekly Python seminars for 20–25 students.",
        stack: ["Python"],
        short: "Teaching assistant",
    },
    {
        category: "military",
        title: "LMG Gunner",
        org: "Norwegian Armed Forces",
        period: "Apr 2022 – Apr 2023",
        size: "small",
    },
];
