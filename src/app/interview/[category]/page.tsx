"use client";

import { use, useState, useRef } from "react";
import Link from "next/link";
import { interviewQuestions } from "@/data/interview";

function AccordionItem({ q }: { q: (typeof interviewQuestions)[0] }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  const diffBadge: Record<string, string> = {
    Easy: "badge-green",
    Medium: "badge-yellow",
    Hard: "badge-red",
  };

  return (
    <div className={`accordion-item ${open ? "open" : ""}`}>
      <button
        className="accordion-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", flex: 1 }}>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", alignItems: "center" }}>
            <span className={`badge ${diffBadge[q.difficulty]}`}>{q.difficulty}</span>
          </div>
          <span>{q.question}</span>
        </div>
        <svg className="accordion-icon" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className="accordion-body"
        ref={bodyRef}
        style={{ maxHeight: open ? (bodyRef.current?.scrollHeight ?? 800) + "px" : 0 }}
      >
        <div className="accordion-body-inner">
          <p style={{ marginBottom: q.link ? "0.75rem" : 0 }}>{q.answer}</p>
          {q.link && (
            <a href={q.link} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontSize: "0.82rem", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
              📖 Read more →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InterviewCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = use(params);
  const { category: slug } = resolvedParams;

  const filtered = interviewQuestions.filter((q) => 
    q.category.toLowerCase().replace(".", "") === slug
  );

  const categoryName = filtered.length > 0 ? filtered[0].category : "Unknown Category";

  return (
    <main className="page-content">
      {/* Back Link */}
      <div style={{ marginBottom: "1.5rem" }}>
        <Link href="/interview" style={{ color: "var(--text-muted)", fontSize: "0.9rem", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
          </svg>
          Back to Categories
        </Link>
      </div>

      <div className="section-title">
        <h1>{categoryName} <span className="title-gradient">Interview Questions</span></h1>
        <p>
          Master your next {categoryName} interview. Explore {filtered.length} core concepts and questions below.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {filtered.map((q) => <AccordionItem key={q.id} q={q} />)}
      </div>
    </main>
  );
}
