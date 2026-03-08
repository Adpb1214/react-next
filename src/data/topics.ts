import { Topic } from "@/types/topic";

export const topics: Topic[] = [

  {
    slug: "react-hooks",
    title: "React Hooks",
    description: "Deep dive into useState, useEffect, useRef, useMemo, useCallback, useContext and custom hooks.",
    icon: "🪝",
    tags: ["useState", "useEffect", "Custom Hooks"],
  },


  {
    slug: "nextjs-data-fetching",
    title: "Data Fetching",
    description: "Master fetch with caching, ISR, dynamic segments, route handlers, and Tanstack Query with Next.js.",
    icon: "🌐",
    tags: ["Fetch", "ISR", "React Query"],
  },
  {
    slug: "form-validation",
    title: "Form Validation",
    description: "Robust, type-safe forms using React Hook Form and Zod validation.",
    icon: "📋",
    tags: ["React Hook Form", "Zod", "Validation"],
    subTopics: [
      {
        title: "React Hook Form",
        description: "Performant, flexible and extensible forms with easy-to-use validation.",
        youtubeVideoId: "RkXv4AXXC_4",
        codeLanguage: "tsx",
        codeSnippet: `import { useForm } from "react-hook-form";

export function SimpleForm() {
  const { register, handleSubmit } = useForm();
  
  return (
    <form onSubmit={handleSubmit(data => console.log(data))}>
      <input {...register("firstName", { required: true })} />
      <button type="submit">Submit</button>
    </form>
  );
}`
      },
      {
        title: "Zod Integration",
        description: "Type-first schema validation natively integrating with RHF.",
        youtubeVideoId: "qyzznUNe1ho",
        codeLanguage: "tsx",
        codeSnippet: `import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export function LoginForm() {
  const { register, handleSubmit } = useForm({
    resolver: zodResolver(schema)
  });

  return (
    <form onSubmit={handleSubmit(data => console.log(data))}>
      <input type="email" {...register('email')} />
      <input type="password" {...register('password')} />
      <button type="submit">Login</button>
    </form>
  );
}`
      }
    ]
  },
  {
    slug: "global-stores",
    title: "Global State Management",
    description: "Deep dive into Zustand, Redux Toolkit, and React Context API for managing global application state.",
    icon: "🌍",
    tags: ["Zustand", "Redux", "Context"],
    subTopics: [
      {
        title: "Zustand",
        description: "A small, fast, and scalable bearbones state management solution.",
        youtubeVideoId: "co3ZJ0ktI7c",
        codeLanguage: "ts",
        codeSnippet: `import { create } from 'zustand';

interface StoreState {
  count: number;
  inc: () => void;
}

export const useStore = create<StoreState>((set) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),
}));`
      },
      {
        title: "Redux Toolkit",
        description: "The official, opinionated, batteries-included toolset for efficient Redux development.",
        youtubeVideoId: "jlj1BWQYtcA",
        codeLanguage: "ts",
        codeSnippet: `import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 }
  }
})

export const { increment } = counterSlice.actions
export default counterSlice.reducer`
      },
      {
        title: "Context API",
        description: "React's built-in way to pass data through the component tree without prop drilling.",
        youtubeVideoId: "5LrDIWkK_Bc", // placeholder
        codeLanguage: "tsx",
        codeSnippet: `import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

export function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <div>Current theme: {theme}</div>;
}`
      }
    ]
  },
  {
    slug: "ui-animation",
    title: "UI & Animation",
    description: "Build beautiful interfaces with Shadcn UI and add fluid animations using Framer Motion.",
    icon: "✨",
    tags: ["Shadcn", "Framer Motion", "UI"],
    subTopics: [
      {
        title: "Overview",
        description: "Framer Motion is a powerful, production-ready animation library for React. It allows you to create smooth, complex animations and gestures with minimal boilerplate. You can animate components, define transitions, and respond to user interactions, all with a declarative API that fits naturally into React.",
        youtubeVideoId: "JALCoY9MQg8"
      },
      {
        title: "Installation & Setup",
        description: "Install the library via npm or yarn, and import the motion component. In this example, the motion.div component fades in from opacity 0 to 1 over one second.",
        codeLanguage: "tsx",
        codeSnippet: `// 1. Install Framer Motion
// npm install framer-motion

// 2. Import Framer Motion Components
import { motion } from 'framer-motion';

export default function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      Hello, Framer Motion!
    </motion.div>
  );
}`
      },
      {
        title: "Adding Animations",
        description: "You can add various animations like scaling, rotating, or dragging. This will scale the element up when hovered and scale it down when tapped.",
        codeLanguage: "tsx",
        codeSnippet: `<motion.div
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  style={{ width: 100, height: 100, background: 'rebeccapurple' }}
/>`
      },
      {
        title: "Gestures & Constraints",
        description: "Framer Motion also supports drag, layout transitions, and shared element animations. This lets users drag the element within constraints.",
        codeLanguage: "tsx",
        codeSnippet: `<motion.div
  drag
  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
  style={{ width: 100, height: 100, background: 'tomato' }}
/>`
      },
      {
        title: "Route Animations",
        description: "In Next.js, you can animate components when a route changes by using the built-in useEffect and AnimatePresence component. AnimatePresence ensures that components animate out when leaving the page.",
        codeLanguage: "tsx",
        codeSnippet: `import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

export default function Page() {
  useEffect(() => {
    // Custom logic on route change if needed
  }, []);

  return (
    <AnimatePresence exitBeforeEnter>
      {/* Animate components here based on route */}
    </AnimatePresence>
  );
}`
      },
      {
        title: "Architecture Flow",
        description: "Architectural Flow for Framer Motion Integration",
        codeLanguage: "text",
        codeSnippet: `1. Developer builds components using Framer Motion.

2. Motion components are integrated into React/Next.js structure.

3. Animations are defined using declarative props (e.g., initial, animate, whileHover).

4. Project is deployed via Vercel, ensuring animations work smoothly in production.

5. Users interact with the animated components on the live app.`
      }
    ]
  },
  {
    slug: "git-github",
    title: "Git & GitHub Workflow",
    description: "Master essential version control: cloning, branching, merging, and resolving conflicts.",
    icon: "🐙",
    tags: ["Git", "GitHub", "Version Control"],
    subTopics: [
      {
        title: "Adding & Cloning",
        description: "How to initialize a repository, add changes, and clone existing projects.",
        // youtubeVideoId: "8JJ101D3knE", // placeholder
        codeLanguage: "bash",
        codeSnippet: `# Clone a repository
git clone https://github.com/user/repo.git

# Initialize a new git repository
git init

# Add all changed files to staging
git add .

# Commit changes
git commit -m "Initial commit"`
      },
      {
        title: "Branching",
        description: "Create, switch, and manage branches to safely develop features.",
        // youtubeVideoId: "e2I10Nq6G4A", // placeholder
        codeLanguage: "bash",
        codeSnippet: `# Create and switch to a new branch
git checkout -b feature/new-login

# Switch to an existing branch
git checkout main

# List all local branches
git branch

# Push branch to remote
git push -u origin feature/new-login`
      },
      {
        title: "Merging & Conflicts",
        description: "Merge branches together and resolve merge conflicts when they occur.",
        youtubeVideoId: "6QNgbD2m7gA",
        codeLanguage: "bash",
        codeSnippet: `# Merge feature branch into current branch (e.g. main)
git merge feature/new-login

# If conflict occurs:
# 1. Open conflicting files and resolve markers (<<<< === >>>>)
# 2. Add resolved files
git add resolved-file.ts
# 3. Complete the merge
git commit -m "Merge and resolve conflicts"`
      }
    ]
  },
  // {
  //   slug: "authentication",
  //   title: "Authentication",
  //   description: "Implement secure auth with NextAuth.js / Auth.js, JWTs, sessions, OAuth providers, and middleware.",
  //   icon: "🔒",
  //   tags: ["NextAuth", "JWT", "OAuth"],
  // },
  {
    slug: "performance",
    title: "Performance Optimization",
    description: "Code splitting, lazy loading, memoization, Image optimization, and Web Vitals in React & Next.js.",
    icon: "⚡",
    tags: ["Memoization", "Web Vitals", "Lazy Load"],
  },
  {
    slug: "deployment",
    title: "Deployment & DevOps",
    description: "Deploy Next.js apps to Vercel, Docker, and AWS. CI/CD pipelines, env variables, and edge functions.",
    icon: "🚀",
    tags: ["Vercel", "Docker", "CI/CD"],
    subTopics: [
      {
        title: "Vercel Deploy",
        description: "Deploying a Next.js application to Vercel using GitHub for automatic CI/CD. Continuous deployment out of the box.",
        youtubeVideoId: "2HBIzEx6IZA",
        codeLanguage: "bash",
        codeSnippet: `# 1. Create your Next.js project locally
npx create-next-app@latest my-app
cd my-app

# 2. Add files to Git and commit
git init
git add .
git commit -m "Initial commit"

# 3. Create a GitHub repo & Push code
git branch -M main
git remote add origin https://github.com/username/repo.git
git push -u origin main

# 4. Deploy via Vercel Dashboard
# -> Go to vercel.com and sign in with GitHub
# -> Click 'Add New Project'
# -> Auto-import your Next.js repository & click 'Deploy'
# -> Vercel automatically runs 'next build' and optimizes files

# 5. Continuous Deployment
# Any future pushes to 'main' will automatically build and redeploy!
git commit -am "update layout"
git push`
      },
      {
        title: "Architecture Flow",
        description: "Understanding how a Next.js app travels from the developer's laptop to users worldwide across Vercel's global CDN Network.",
        codeLanguage: "text",
        codeSnippet: `Developer (Local Environment)
   │
   │ Push Code
   ▼
GitHub Repository (Source of Truth)
   │
   │ Vercel Webhook Trigger
   ▼
Vercel Build Server
   │
   │ Step 1: Install Dependencies
   │ Step 2: Run 'next build'
   │ Output: Static Pages, Server Functions, Edge Middleware
   ▼
Vercel Global Edge CDN
   │
   ▼
Users 🌍 (Experiencing incredibly fast load times)`
      }
    ]
  },
];
