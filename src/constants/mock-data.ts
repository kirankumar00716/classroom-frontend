import {Subject} from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 1,
        name: "Introduction to Computer Science",
        code: "CS101",
        department: "CS",
        description: "A fundamental course covering the basics of programming, algorithms, and computer systems.",
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        name: "Calculus I",
        code: "MATH101",
        department: "MATH",
        description: "An introduction to differential and integral calculus, focusing on limits, derivatives, and integrals.",
        createdAt: new Date().toISOString(),
    },
    {
        id: 3,
        name: "English Composition",
        code: "ENG101",
        department: "ENGLISH",
        description: "Focuses on developing writing skills through various rhetorical strategies and critical thinking.",
        createdAt: new Date().toISOString(),
    },
];