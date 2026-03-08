import Link from "next/link";
import { interviewQuestions } from "@/data/interview";

export default function InterviewPage() {
  // Extract unique categories
  const categoriesMap = new Map<string, { count: number; description: string }>();
  
  // Custom descriptions per category
  const descriptions: Record<string, string> = {
    JavaScript: "Core language features, closures, event loop, hoisting, and ES6+ concepts.",
    React: "Virtual DOM, hooks, component lifecycle, optimization, and state management.",
    "Next.js": "App Router, Server Components, SSR/SSG/ISR, Data Fetching, and caching.",
    TypeScript: "Types vs Interfaces, Generics, Utility Types, and advanced type safety.",
    CSS: "Box Model, Flexbox/Grid, positioning, responsive design, and animations.",
  };

  interviewQuestions.forEach(q => {
    if (!categoriesMap.has(q.category)) {
      categoriesMap.set(q.category, { count: 1, description: descriptions[q.category] || "Common interview questions for this topic." });
    } else {
      categoriesMap.get(q.category)!.count++;
    }
  });

  const categories = Array.from(categoriesMap.entries()).map(([name, data]) => ({
    name,
    slug: name.toLowerCase().replace(".", ""),
    ...data
  }));

  return (
    <main className="page-content">
      <div className="section-title">
        <h1>🎯 <span className="title-gradient">Interview Prep</span></h1>
        <p>
          Master your front-end interviews. We have compiled the most common and tricky questions across key technologies. 
          Select a category below to get started.
        </p>
      </div>

      <div style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
        {categories.map((cat) => (
          <div key={cat.name} className="card" style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>{cat.name}</h2>
              <span className="badge badge-indigo">{cat.count} Questions</span>
            </div>
            
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.5, marginBottom: "1.5rem", flex: 1 }}>
              {cat.description}
            </p>

            <Link href={`/interview/${cat.slug}`} className="sidebar-link" style={{ justifyContent: "center", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "0.6rem", fontWeight: 500 }}>
              Start {cat.name} Prep →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
