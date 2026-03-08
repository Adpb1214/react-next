import Link from "next/link";
import { topics } from "@/data/topics";
import { videos } from "@/data/videos";
import { projects } from "@/data/projects";

export default function HomePage() {
  const featuredTopics = topics.slice(0, 6);
  const featuredVideos = videos.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="page-content">

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="hero animate-fadeup">
        <div className="hero-eyebrow">
          <span>🚀</span> Free React &amp; Next.js Learning Hub
        </div>
        <h1>
          Learn{" "}
          <span className="hero-gradient">React &amp; Next.js</span>
          <br />
          the right way.
        </h1>
        <p>
          Curated topics, real-world projects, video tutorials, code snippets,
          interview prep, and open-source resources — everything you need to go
          from beginner to production-ready developer.
        </p>
        <div className="hero-actions">
          <Link href="/topics" className="btn btn-primary">
            Start Learning →
          </Link>
          <Link href="/projects" className="btn btn-outline">
            Browse Projects
          </Link>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────── */}
      <div className="stats-bar animate-fadeup" style={{ animationDelay: "0.1s" }}>
        {[
          { value: "12+", label: "Topics Covered" },
          { value: "9",   label: "Video Tutorials" },
          { value: "18",  label: "Interview Q&As" },
          { value: "6",   label: "Code Snippets" },
          { value: "8",   label: "Open Source Picks" },
        ].map((s) => (
          <div className="stat-item" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── Featured Topics ──────────────────────────── */}
      <section style={{ marginBottom: "3rem" }}>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontSize: "1.35rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            📚 Popular Topics
          </h2>
          <Link href="/topics" className="btn btn-ghost" style={{ fontSize: "0.82rem" }}>
            View all →
          </Link>
        </div>
        <div className="grid-3">
          {featuredTopics.map((topic) => (
            <Link href={`/topics/${topic.slug}`} key={topic.slug} className="card" style={{ display: "block" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.6rem" }}>{topic.icon}</div>
              <div style={{ fontWeight: 700, marginBottom: "0.3rem", fontSize: "0.95rem" }}>{topic.title}</div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.6 }} className="line-clamp-2">
                {topic.description}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.75rem" }}>
                {topic.tags?.slice(0, 2).map((t) => (
                  <span key={t} className="badge badge-indigo">{t}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Videos ──────────────────────────── */}
      <section style={{ marginBottom: "3rem" }}>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontSize: "1.35rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            🎬 Video Tutorials
          </h2>
          <Link href="/videos" className="btn btn-ghost" style={{ fontSize: "0.82rem" }}>
            View all →
          </Link>
        </div>
        <div className="grid-3">
          {featuredVideos.map((video) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{ display: "block" }}
            >
              <div style={{ position: "relative", aspectRatio: "16/9", borderRadius: "var(--radius-sm)", overflow: "hidden", marginBottom: "0.85rem", background: "#000" }}>
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                  alt={video.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{
                  position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(0,0,0,0.3)"
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "1.1rem", marginLeft: 3 }}>▶</span>
                  </div>
                </div>
              </div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", lineHeight: 1.4 }} className="line-clamp-2">{video.title}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.5rem" }}>
                {video.tags?.slice(0, 2).map((t) => (
                  <span key={t} className="badge badge-cyan">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Featured Projects ────────────────────────── */}
      <section style={{ marginBottom: "3rem" }}>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontSize: "1.35rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            🚀 Build Projects
          </h2>
          <Link href="/projects" className="btn btn-ghost" style={{ fontSize: "0.82rem" }}>
            View all →
          </Link>
        </div>
        <div className="grid-3">
          {featuredProjects.map((project) => (
            <Link href={`/projects/${project.slug}`} key={project.slug} className="card" style={{ display: "block" }}>
              <div style={{ fontWeight: 700, marginBottom: "0.3rem" }}>{project.title}</div>
              <div style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.6 }} className="line-clamp-2">
                {project.description}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.75rem" }}>
                {project.tags?.slice(0, 3).map((t) => (
                  <span key={t} className="badge badge-green">{t}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(6,182,212,0.08))",
        border: "1px solid rgba(99,102,241,0.2)",
        borderRadius: "var(--radius-xl)",
        padding: "2.5rem",
        textAlign: "center",
      }}>
        <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>🎯</div>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem" }}>
          Ready for Interviews?
        </h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", maxWidth: 500, margin: "0 auto 1.5rem" }}>
          Practice 18+ real interview questions with detailed answers covering JavaScript, React, Next.js, TypeScript, and CSS.
        </p>
        <Link href="/interview" className="btn btn-primary">
          Practice Interview Questions
        </Link>
      </section>

    </main>
  );
}
