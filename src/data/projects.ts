import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "nextjs-blog",
    title: "Markdown Blog with Next.js",
    description: "Build a statically generated blog using Next.js App Router, MDX for content, and Tailwind CSS for styling. Deploy to Vercel in minutes.",
    tags: ["Next.js", "MDX", "Tailwind"],
    githubUrl: "https://github.com/vercel/next.js/tree/canary/examples/blog",
    liveUrl: "https://next-blog-starter.vercel.app",
  },
  {
    slug: "fullstack-todo",
    title: "Full-Stack Todo App",
    description: "A production-grade todo app with React, Next.js, Server Actions, Prisma ORM, and PostgreSQL.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Server Actions"],
    githubUrl: "https://github.com/prisma/prisma-examples/tree/latest/typescript/rest-nextjs-api-routes",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Store",
    description: "Full-featured e-commerce platform with product listings, cart, Stripe Checkout, and order management.",
    tags: ["Next.js", "Stripe", "TypeScript"],
    githubUrl: "https://github.com/vercel/commerce",
    liveUrl: "https://demo.vercel.store",
  },
  {
    slug: "auth-app",
    title: "Authentication with Auth.js",
    description: "Complete authentication system with Google & GitHub OAuth, email/password, and protected routes using Auth.js (NextAuth v5).",
    tags: ["Next.js", "Auth.js", "OAuth"],
    githubUrl: "https://github.com/nextauthjs/next-auth/tree/main/apps/examples/nextjs",
  },
  {
    slug: "dashboard",
    title: "Analytics Dashboard",
    description: "A data-rich admin dashboard built with Next.js, Recharts for data visualization, and ShadCN UI components.",
    tags: ["Next.js", "Recharts", "ShadCN"],
    githubUrl: "https://github.com/vercel/nextjs-dashboard",
    liveUrl: "https://nextjs-dashboard-ten-chi.vercel.app",
  },
  {
    slug: "realtime-chat",
    title: "Real-Time Chat App",
    description: "WebSocket-powered chat app with rooms, typing indicators, and message history using Next.js and Pusher.",
    tags: ["Next.js", "WebSockets", "Pusher"],
    githubUrl: "https://github.com/pusher/pusher-channels-auth-example",
  },
];
