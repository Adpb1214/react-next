"use client";

import Link from "next/link";

const jobVacancies = [
  {
    id: 1,
    title: "Senior React Developer - Remote",
    company: "TechNova Solutions",
    link: "https://www.linkedin.com/jobs", // Placeholder links
    date: "Today",
    tags: ["React", "TypeScript", "Redux"],
  },
  {
    id: 2,
    title: "Next.js Fullstack Engineer",
    company: "Frontend Masters Inc.",
    link: "https://www.linkedin.com/jobs",
    date: "Yesterday",
    tags: ["Next.js", "Node.js", "Tailwind"],
  },
  {
    id: 3,
    title: "UI Engineer (Design Systems)",
    company: "Creative Studio",
    link: "https://www.linkedin.com/jobs",
    date: "3 days ago",
    tags: ["React", "CSS", "Figma"],
  },
  {
    id: 4,
    title: "Frontend Architect",
    company: "Global E-Commerce",
    link: "https://www.linkedin.com/jobs",
    date: "1 week ago",
    tags: ["React", "React Query", "System Design"],
  },
];

export default function JobsPage() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>💼 <span className="title-gradient">Job Vacancies</span></h1>
        <p>Curated list of top React and Next.js remote job opportunities. Updated regularly.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {jobVacancies.map((job) => (
          <a
            key={job.id}
            href={job.link}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              textDecoration: "none",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.25rem" }}>{job.title}</h2>
              <div style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "0.75rem" }}>
                {job.company} • <span>{job.date}</span>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {job.tags.map(tag => (
                  <span key={tag} className="badge badge-indigo">{tag}</span>
                ))}
              </div>
            </div>
            
            <div style={{ color: "var(--accent)" }}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </a>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "3rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
        Want to post a job? <a href="mailto:contact@reactnexthub.com" style={{ color: "var(--accent)" }}>Contact us</a>
      </div>
    </main>
  );
}
