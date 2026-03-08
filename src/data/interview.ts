export interface InterviewQuestion {
  id: string;
  question: string;
  answer: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  link?: string;
}

export const interviewQuestions: InterviewQuestion[] = [
  // JavaScript
  {
    id: "iq1",
    question: "What is the difference between == and === in JavaScript?",
    answer: "== performs type coercion before comparison (1 == '1' is true), while === checks both value and type without coercion (1 === '1' is false). Always prefer === for predictable behavior.",
    category: "JavaScript",
    difficulty: "Easy",
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality",
  },
  {
    id: "iq2",
    question: "Explain closures in JavaScript.",
    answer: "A closure is a function that retains access to variables from its outer lexical scope even after the outer function has returned. Closures enable data encapsulation, factory functions, and module patterns.",
    category: "JavaScript",
    difficulty: "Medium",
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
  },
  {
    id: "iq3",
    question: "What is the event loop and how does it work?",
    answer: "JavaScript is single-threaded. The event loop continuously checks the call stack and, when it's empty, pushes callbacks from the microtask queue (Promises) first, then the macrotask queue (setTimeout, setInterval) into the stack for execution.",
    category: "JavaScript",
    difficulty: "Hard",
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop",
  },
  {
    id: "iq4",
    question: "What is the difference between var, let, and const?",
    answer: "var is function-scoped and hoisted (undefined). let and const are block-scoped and in the TDZ. const requires initialization and cannot be reassigned (though object contents can be mutated). Use const by default, let when reassignment is needed, avoid var.",
    category: "JavaScript",
    difficulty: "Easy",
  },
  {
    id: "iq5",
    question: "What are Promises and how do they work?",
    answer: "A Promise represents an eventual value — it can be pending, fulfilled, or rejected. Promises chain with .then()/.catch()/.finally() or async/await syntax. They are part of the microtask queue, executing before setTimeout callbacks.",
    category: "JavaScript",
    difficulty: "Medium",
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
  },
  // React
  {
    id: "iq6",
    question: "What is the Virtual DOM and why does React use it?",
    answer: "The Virtual DOM is an in-memory lightweight representation of the real DOM. React uses it via reconciliation — diffing the current and next virtual trees — to compute the minimal set of actual DOM mutations, making UI updates efficient.",
    category: "React",
    difficulty: "Easy",
    link: "https://react.dev/learn/preserving-and-resetting-state",
  },
  {
    id: "iq7",
    question: "What is the difference between useMemo and useCallback?",
    answer: "useMemo caches the return value of a function, re-running it only when its dependencies change. useCallback caches the function reference itself. Use useMemo for expensive computations, useCallback for stable references passed to child components that use React.memo.",
    category: "React",
    difficulty: "Medium",
    link: "https://react.dev/reference/react/useMemo",
  },
  {
    id: "iq8",
    question: "What is prop drilling and how do you fix it?",
    answer: "Prop drilling is passing props through multiple component layers where intermediate components don't need the data. Solutions: React Context API for simple cases, Zustand/Redux for complex global state, or component composition to co-locate state closer to consumers.",
    category: "React",
    difficulty: "Easy",
  },
  {
    id: "iq9",
    question: "Explain the React component lifecycle.",
    answer: "With hooks: mounting = component renders + useEffect runs after paint. Updating = re-render on state/prop change + useEffect cleanup & re-run if deps changed. Unmounting = useEffect cleanup function runs. Replaces the old componentDidMount, componentDidUpdate, componentWillUnmount pattern.",
    category: "React",
    difficulty: "Medium",
    link: "https://react.dev/learn/lifecycle-of-reactive-effects",
  },
  {
    id: "iq10",
    question: "What are React Server Components? How do they differ from Client Components?",
    answer: "RSCs render on the server, never ship JavaScript to the client, can directly access databases/FS, and cannot use useState/useEffect or browser APIs. Client Components ('use client') run in the browser and support interactivity. RSCs reduce bundle size dramatically.",
    category: "React",
    difficulty: "Hard",
    link: "https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023",
  },
  // Next.js
  {
    id: "iq11",
    question: "What is the difference between SSR, SSG, and ISR in Next.js?",
    answer: "SSR (Server-Side Rendering): HTML generated on each request. SSG (Static Site Generation): HTML pre-built at build time — fastest. ISR (Incremental Static Regeneration): SSG with time-based or on-demand re-validation, combining static speed with fresh data.",
    category: "Next.js",
    difficulty: "Medium",
    link: "https://nextjs.org/docs/app/building-your-application/rendering",
  },
  {
    id: "iq12",
    question: "How does the Next.js App Router differ from the Pages Router?",
    answer: "App Router uses React Server Components by default, supports nested layouts, loading.tsx, error.tsx, route groups, and Server Actions. Pages Router uses getServerSideProps/getStaticProps and everything is a Client Component. App Router is the recommended approach.",
    category: "Next.js",
    difficulty: "Medium",
    link: "https://nextjs.org/docs/app",
  },
  {
    id: "iq13",
    question: "What are Server Actions in Next.js?",
    answer: "Server Actions are async functions marked with 'use server' that run on the server. They can be called directly from forms or Client Components and handle mutations (database writes) without creating API routes. They integrate with revalidatePath and revalidateTag for cache invalidation.",
    category: "Next.js",
    difficulty: "Hard",
    link: "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations",
  },
  // TypeScript
  {
    id: "iq14",
    question: "What is the difference between interface and type in TypeScript?",
    answer: "Both define object shapes. Interfaces support declaration merging and are better for public API contracts. Type aliases can represent unions, intersections, tuples, and primitives — more flexible. Use interface for object/class shapes, type for complex unions and utility types.",
    category: "TypeScript",
    difficulty: "Medium",
    link: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
  },
  {
    id: "iq15",
    question: "What are generics in TypeScript and when would you use them?",
    answer: "Generics let you write reusable, type-safe code that works with multiple types. Instead of any, use a type parameter <T> to preserve type information. Use them for utility functions, hooks, API response wrappers, and data structures that work with various types.",
    category: "TypeScript",
    difficulty: "Medium",
    link: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
  },
  {
    id: "iq16",
    question: "What are some useful TypeScript utility types?",
    answer: "Partial<T> makes all props optional. Required<T> makes all required. Readonly<T> prevents mutation. Pick<T, K> selects keys. Omit<T, K> excludes keys. Record<K, V> creates a map type. ReturnType<F> extracts function return type. Parameters<F> extracts parameter tuple.",
    category: "TypeScript",
    difficulty: "Medium",
  },
  // CSS
  {
    id: "iq17",
    question: "What is the CSS Box Model?",
    answer: "Every element is a box with: content (text/images), padding (inside border), border, and margin (outside). box-sizing: border-box includes padding and border in the element's width/height — the standard in modern CSS resets.",
    category: "CSS",
    difficulty: "Easy",
  },
  {
    id: "iq18",
    question: "What is the difference between position: relative, absolute, fixed, and sticky?",
    answer: "relative: offset from its normal position, stays in flow. absolute: removed from flow, positioned relative to nearest positioned ancestor. fixed: relative to viewport, stays on scroll. sticky: combination — stays in flow until scroll threshold, then acts like fixed.",
    category: "CSS",
    difficulty: "Medium",
  },
];
