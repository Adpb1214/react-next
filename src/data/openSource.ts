export interface OpenSourceProject {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
  stars: number;
  language: string;
  tags?: string[];
}

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: "os1",
    name: "Next.js",
    description: "The React framework for the web — App Router, SSR, SSG, ISR, API routes, image optimization, and TypeScript support.",
    githubUrl: "https://github.com/vercel/next.js",
    stars: 125000,
    language: "TypeScript",
    tags: ["Framework", "SSR", "Vercel"],
  },
  {
    id: "os2",
    name: "React",
    description: "The library for web and native user interfaces — built by Meta. The foundation of modern frontend development.",
    githubUrl: "https://github.com/facebook/react",
    stars: 225000,
    language: "JavaScript",
    tags: ["UI Library", "Components", "Hooks"],
  },
  {
    id: "os3",
    name: "Zustand",
    description: "A small, fast, and scalable bear-bones state management solution using simplified flux principles.",
    githubUrl: "https://github.com/pmndrs/zustand",
    stars: 44000,
    language: "TypeScript",
    tags: ["State Management", "React"],
  },
  {
    id: "os4",
    name: "Prisma",
    description: "Next-generation ORM for Node.js and TypeScript. Supports PostgreSQL, MySQL, SQLite, MongoDB, and more.",
    githubUrl: "https://github.com/prisma/prisma",
    stars: 38000,
    language: "TypeScript",
    tags: ["ORM", "Database", "Node.js"],
  },
  {
    id: "os5",
    name: "Tanstack Query",
    description: "Powerful asynchronous state management for React — caching, background updates, and stale-while-revalidate.",
    githubUrl: "https://github.com/TanStack/query",
    stars: 41000,
    language: "TypeScript",
    tags: ["Data Fetching", "Caching", "React"],
  },
  {
    id: "os6",
    name: "Auth.js (NextAuth)",
    description: "Authentication for the Web — supports 80+ OAuth providers, JWTs, database sessions, and Next.js integration.",
    githubUrl: "https://github.com/nextauthjs/next-auth",
    stars: 24000,
    language: "TypeScript",
    tags: ["Auth", "OAuth", "Next.js"],
  },
  {
    id: "os7",
    name: "Zod",
    description: "TypeScript-first schema validation with static type inference. Validate forms, API inputs, and env vars.",
    githubUrl: "https://github.com/colinhacks/zod",
    stars: 33000,
    language: "TypeScript",
    tags: ["Validation", "TypeScript"],
  },
  {
    id: "os8",
    name: "Framer Motion",
    description: "A production-ready motion library for React. Easy to use animations, gestures, and layout transitions.",
    githubUrl: "https://github.com/framer/motion",
    stars: 23000,
    language: "TypeScript",
    tags: ["Animation", "React", "UI"],
  },
];
