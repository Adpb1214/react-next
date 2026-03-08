import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "notes-app",
    title: "Notes App (Medium)",
    description: "Create notes like Google Keep integrating robust Server Actions and local storage or Supabase for a seamless experience.",
    tags: ["Next.js", "Server Actions", "Local storage or Supabase"],
    features: ["Create notes", "Edit notes", "Delete notes", "Search notes", "Categories"],
    concepts: ["CRUD", "API routes", "Server Components"],
  },
  {
    slug: "task-manager",
    title: "Task Manager (Trello-style)",
    description: "A drag and drop project management tool mapped with optimistic UI updates and robust task status tracking.",
    tags: ["Next.js", "Drag and drop library", "Server actions", "Database"],
    features: ["Projects", "Tasks", "Drag and drop", "Task status"],
    concepts: ["Client components", "Optimistic UI", "API mutations"],
  },
  {
    slug: "auth-system",
    title: "Authentication System (Production Concept)",
    description: "A comprehensive production-ready concept for handling secure user access using JWT and routing protection.",
    tags: ["Middleware", "Next.js"],
    features: ["Register", "Login", "Logout", "Protected routes", "JWT tokens"],
    concepts: ["Route protection", "Authentication", "Cookies"],
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Store (Advanced)",
    description: "Build an advanced e-commerce platform emphasizing dynamic routes for product pages and precise SSR implementations.",
    tags: ["Dynamic routes", "SSR", "Caching", "Server Actions"],
    features: ["Product list", "Product page", "Cart", "Checkout", "Orders"],
    concepts: ["Dynamic routes (/product/[id])", "SSR", "Caching", "Server Actions"],
  },
  {
    slug: "ai-saas",
    title: "AI SaaS Tool (Very Impressive Project)",
    description: "Build an AI Resume Builder that streams OpenAI API responses and leverages edge functions for blazingly fast execution.",
    tags: ["Next.js", "OpenAI API", "Server Actions", "Edge functions"],
    features: ["Generate resume", "Edit resume", "Download PDF"],
    concepts: ["Streaming responses", "AI integration", "API security"],
  },
  {
    slug: "admin-dashboard",
    title: "Multi-tenant Admin Dashboard (Big Project)",
    description: "A robust scalable dashboard emphasizing diverse data fetching techniques, intricate tables, and role-based access control.",
    tags: ["Next.js", "Tanstack Query", "Tanstack Table", "Charts"],
    features: ["Authentication", "Role based access", "Dashboard analytics", "Tables", "Settings", "API integration"],
    concepts: ["Server + Client components", "Pagination", "Middleware", "Caching"],
  }
];
