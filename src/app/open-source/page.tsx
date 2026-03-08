import { openSourceProjects } from "@/data/openSource";

export const metadata = {
  title: "Open Source",
  description: "Essential open-source libraries and tools for React & Next.js developers.",
};

function formatStars(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(0) + "k";
  return String(n);
}

export default function OpenSourcePage() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>🌐 <span className="title-gradient">Open Source</span></h1>
        <p>Essential open-source libraries and tools every React &amp; Next.js developer should know.</p>
      </div>

      <div className="grid-2">
        {openSourceProjects.map((project) => (
          <a
            key={project.id}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}
          >
            <div className="flex items-center justify-between">
              <div style={{ fontWeight: 800, fontSize: "1.05rem" }}>{project.name}</div>
              <div className="flex items-center gap-2">
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.2rem" }}>
                  ⭐ {formatStars(project.stars)}
                </span>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: "var(--text-muted)" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </div>

            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65, flex: 1 }}>
              {project.description}
            </p>

            <div className="flex items-center gap-2" style={{ flexWrap: "wrap" }}>
              <span className="badge badge-default font-mono" style={{ fontSize: "0.68rem" }}>
                {project.language}
              </span>
              {project.tags?.map((t) => (
                <span key={t} className="badge badge-indigo">{t}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
