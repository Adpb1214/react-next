import { topics } from "@/data/topics";
import { notFound } from "next/navigation";
import Link from "next/link";
import VideoEmbed from "@/components/VideoEmbed";
import CodeBlock from "@/components/CodeBlock";

interface Props { params: { slug: string }; }

export async function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}
export async function generateMetadata({ params }: Props) {
  const topic = topics.find((t) => t.slug === params.slug);
  if (!topic) return {};
  return { title: topic.title, description: topic.description };
}

export default function TopicDetailPage({ params }: Props) {
  const topic = topics.find((t) => t.slug === params.slug);
  if (!topic) notFound();

  return (
    <main className="page-content">
      <Link href="/topics" className="btn btn-ghost" style={{ marginBottom: "1.5rem", display: "inline-flex", fontSize: "0.82rem" }}>
        ← Back to Topics
      </Link>

      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>{topic.icon}</div>
        <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 2.5rem)", fontWeight: 900, letterSpacing: "-0.035em", marginBottom: "0.75rem" }}>
          {topic.title}
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", maxWidth: 640, lineHeight: 1.7 }}>
          {topic.description}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "1rem" }}>
          {topic.tags?.map((tag) => (
            <span key={tag} className="badge badge-indigo">{tag}</span>
          ))}
        </div>
      </div>

      {topic.youtubeVideoId && (
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>🎬 Quick Video Intro</h2>
          <VideoEmbed video={{ id: topic.slug, title: topic.title, youtubeId: topic.youtubeVideoId, description: topic.description }} />
        </div>
      )}

      {topic.codeSnippet && (
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>💻 Code Example</h2>
          <CodeBlock code={topic.codeSnippet} language={topic.codeLanguage || "tsx"} filename={topic.title} />
        </div>
      )}

      <div style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.5rem",
      }}>
        <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>📖 Learning Resources</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <a href="https://react.dev/learn" target="_blank" rel="noopener noreferrer" className="sidebar-link" style={{ borderRadius: "var(--radius-sm)" }}>
            🔗 React Official Documentation — react.dev/learn
          </a>
          <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="sidebar-link" style={{ borderRadius: "var(--radius-sm)" }}>
            🔗 Next.js Official Documentation — nextjs.org/docs
          </a>
          <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(topic.title + " tutorial")}`} target="_blank" rel="noopener noreferrer" className="sidebar-link" style={{ borderRadius: "var(--radius-sm)" }}>
            🎬 YouTube Tutorials for {topic.title}
          </a>
        </div>
      </div>
    </main>
  );
}
