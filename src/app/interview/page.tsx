import { interviewLinks } from "@/data/interview";

export default function InterviewPage() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>🎯 <span className="title-gradient">Interview Prep</span></h1>
        <p>
          Master your front-end interviews with these curated external resources spanning Next.js middleware, rendering architectures, and general app-based questions.
        </p>
      </div>

      <div style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
        {interviewLinks.map((item, idx) => (
          <div key={item.id} className="card" style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
              <h2 style={{ fontSize: "1.15rem", fontWeight: 700, lineHeight: 1.4 }}>{item.title}</h2>
              <span className="badge badge-indigo">Link {idx + 1}</span>
            </div>
            
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.5, marginBottom: "1.5rem", flex: 1 }}>
              {item.description}
            </p>

            <a 
              href={item.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sidebar-link" 
              style={{ justifyContent: "center", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "0.6rem", fontWeight: 500 }}
            >
              Read Questions →
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}
