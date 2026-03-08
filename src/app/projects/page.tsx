import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects",
  description: "Real-world React & Next.js project ideas to build and learn from.",
};

export default function ProjectsPage() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>🚀 <span className="title-gradient">Project Ideas</span></h1>
        <p>Explore these curated concepts mapping to real-world tech stacks and architecture requirements. Use these ideas to bolster your portfolio independently!</p>
      </div>

      <div className="grid-2">
        {projects.map((project) => (
          <div
            key={project.slug}
            className="card"
            style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}
          >
            <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "var(--text-primary)" }}>{project.title}</div>
            
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {project.description}
            </p>

            {project.features && (
              <div style={{ marginTop: "0.5rem" }}>
                <strong style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>Features:</strong>
                <ul style={{ paddingLeft: "1.2rem", marginTop: "0.3rem", fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  {project.features.map(f => <li key={f}>{f}</li>)}
                </ul>
              </div>
            )}

            {project.concepts && (
              <div>
                <strong style={{ fontSize: "0.85rem", color: "var(--text-primary)" }}>Key Concepts:</strong>
                <ul style={{ paddingLeft: "1.2rem", marginTop: "0.3rem", fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  {project.concepts.map(c => <li key={c}>{c}</li>)}
                </ul>
              </div>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.5rem" }}>
              {project.tags?.map((t) => (
                <span key={t} className="badge badge-indigo">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
