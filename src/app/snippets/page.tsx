"use client";

import { useState } from "react";
import { snippets } from "@/data/snippets";
import CodeBlock from "@/components/CodeBlock";

const categories = ["Hooks", "Slices", "React Query", "Middleware"];

export default function SnippetsPage() {
  const [activeCategory, setActiveCategory] = useState("Hooks");

  const filtered = snippets.filter((s) => s.category === activeCategory);

  return (
    <main className="page-content">
      <div className="section-title">
        <h1>💡 <span className="title-gradient">Code Snippets</span></h1>
        <p>Real, production-tested code snippets — copy, paste, and ship. No fluff.</p>
      </div>

      <div className="tag-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tag-filter ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
            style={{ textTransform: "capitalize" }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {filtered.map((snippet) => (
          <div key={snippet.id} className="card" style={{ padding: "1.5rem" }}>
            <div className="flex items-center justify-between" style={{ marginBottom: "0.4rem" }}>
              <div style={{ fontWeight: 700, fontSize: "1rem" }}>{snippet.title}</div>
              <div style={{ display: "flex", gap: "0.35rem" }}>
                {snippet.tags?.map((t) => (
                  <span key={t} className="badge badge-indigo">{t}</span>
                ))}
              </div>
            </div>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginBottom: "1rem", lineHeight: 1.6 }}>
              {snippet.description}
            </p>
            <CodeBlock code={snippet.code} language={snippet.language} />
          </div>
        ))}
      </div>
    </main>
  );
}
