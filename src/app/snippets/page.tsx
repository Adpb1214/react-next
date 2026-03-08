"use client";

import { useState } from "react";
import { snippets } from "@/data/snippets";
import CodeBlock from "@/components/CodeBlock";

const allLangs = ["All", ...Array.from(new Set(snippets.map((s) => s.language)))];

export default function SnippetsPage() {
  const [activeLang, setActiveLang] = useState("All");

  const filtered = activeLang === "All" ? snippets : snippets.filter((s) => s.language === activeLang);

  return (
    <main className="page-content">
      <div className="section-title">
        <h1>💡 <span className="title-gradient">Code Snippets</span></h1>
        <p>Real, production-tested code snippets — copy, paste, and ship. No fluff.</p>
      </div>

      <div className="tag-filters">
        {allLangs.map((lang) => (
          <button
            key={lang}
            className={`tag-filter ${activeLang === lang ? "active" : ""}`}
            onClick={() => setActiveLang(lang)}
            style={{ textTransform: "capitalize" }}
          >
            {lang}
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
