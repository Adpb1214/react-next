export interface InterviewLink {
  id: string;
  title: string;
  description: string;
  link: string;
}

export const interviewLinks: InterviewLink[] = [
  {
    id: "link1",
    title: "Middleware Interview Questions",
    description: "Deep dive into Next.js middleware questions covering its execution flow, usage for authentication, redirects, and edge runtime constraints.",
    link: "https://chatgpt.com/share/69ad674a-2008-8000-a445-3d3de4f51a1a",
  },
  {
    id: "link2",
    title: "Next.js Rendering (SSR & SSG)",
    description: "Core questions focusing heavily on Server-Side Rendering (SSR) vs Static Site Generation (SSG) tradeoffs and best use cases.",
    link: "https://chatgpt.com/share/69ad6766-ad98-8000-ac7f-096f7820e8cc",
  },
  {
    id: "link3",
    title: "Folder Structure & Architecture",
    description: "Application-based interview questions regarding proper Next.js App Router folder structuring and rendering architecture decisions.",
    link: "https://chatgpt.com/share/69ad67d5-15f0-8000-a9fa-e181d6d5eb6b",
  },
  {
    id: "link4",
    title: "Application-based Questions",
    description: "Real-world scenario and application-based problem-solving questions typically asked in advanced React and Next.js interviews.",
    link: "https://chatgpt.com/share/69ad67f0-98e0-8000-890b-002498bfcff3",
  },
  {
    id: "link5",
    title: "Top 100 Next.js Interview Questions",
    description: "A comprehensive developer article covering 100 of the most frequently asked Next.js interview questions with detailed answers.",
    link: "https://dev.to/joodi/100-nextjs-interview-questions-with-answers-42a4",
  }
];
