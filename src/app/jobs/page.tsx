"use client";

import Link from "next/link";

const jobVacancies = [
  {
    id: 1,
    title: "Software Development Engineer (Frontend)",
    company: "Indeed Hiring",
    link: "https://in.indeed.com/viewjob?jk=b0fbf0a17f10818d&from=appshareandroid",
    date: "Recently Added",
    tags: ["React", "Frontend", "Engineering"],
  },
  {
    id: 2,
    title: "React / Next.js Developer",
    company: "Indeed Hiring",
    link: "https://in.indeed.com/viewjob?jk=5e70204ddff42f5c&from=appshareandroid",
    date: "Recently Added",
    tags: ["Next.js", "React", "Web Developer"],
  },
  {
    id: 3,
    title: "UI Engineer / Web Developer",
    company: "Indeed Hiring",
    link: "https://in.indeed.com/viewjob?jk=ef3081c8ac9db6e9&from=appshareandroid",
    date: "Recently Added",
    tags: ["UI", "Web Development", "CSS"],
  },
  {
    id: 4,
    title: "Frontend React Engineer",
    company: "Indeed Hiring",
    link: "https://in.indeed.com/viewjob?jk=4586a1097617c7e0&from=appshareandroid",
    date: "Recently Added",
    tags: ["React", "JavaScript", "Software"],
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

      <div style={{ marginTop: "3rem", padding: "1.5rem", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
        <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Looking for more opportunities?</h3>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6 }}>
          We actively suggest keeping an eye on top external portals for React and Next.js roles: 
          <a href="https://remote.co" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", margin: "0 0.4rem" }}>Remote.co</a> for global remote work, and  
          <a href="https://internshala.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", margin: "0 0.4rem" }}>Internshala</a> for starting internships in India.
        </p>
      </div>

      <div style={{ textAlign: "center", marginTop: "2rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
        Want to post a job? <a href="mailto:contact@reactnexthub.com" style={{ color: "var(--accent)" }}>Contact us</a>
      </div>
    </main>
  );
}
