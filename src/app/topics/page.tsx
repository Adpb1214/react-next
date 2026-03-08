"use client";

import { useState, useMemo } from "react";
import { topics } from "@/data/topics";
import { Topic } from "@/types/topic";
import VideoEmbed from "@/components/VideoEmbed";
import CodeBlock from "@/components/CodeBlock";



export default function TopicsPage() {
  const [search, setSearch] = useState("");
  const [selectedTopicSlug, setSelectedTopicSlug] = useState<string | null>(null);
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const filtered = topics.filter((t) => {
    return (
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
    );
  });

  const selectedTopic = useMemo(() => 
    topics.find(t => t.slug === selectedTopicSlug),
  [selectedTopicSlug]);

  if (selectedTopic) {
    return (
      <main className="page-content">
        <button onClick={() => { setActiveTabIndex(0); setSelectedTopicSlug(null); }} className="btn btn-ghost" style={{ marginBottom: "1.5rem", display: "inline-flex", fontSize: "0.82rem", alignItems: "center", gap: "0.4rem" }}>
          ← Back to Topics
        </button>

        <div style={{ marginBottom: "2rem" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>{selectedTopic.icon}</div>
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 2.5rem)", fontWeight: 900, letterSpacing: "-0.035em", marginBottom: "0.75rem" }}>
            {selectedTopic.title}
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", maxWidth: 640, lineHeight: 1.7 }}>
            {selectedTopic.description}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "1rem" }}>
            {selectedTopic.tags?.map((tag) => (
              <span key={tag} className="badge badge-indigo">{tag}</span>
            ))}
          </div>
        </div>

        {selectedTopic.subTopics && selectedTopic.subTopics.length > 0 && (
          <div style={{ display: "flex", borderBottom: "1px solid var(--border)", marginBottom: "2rem", overflowX: "auto" }}>
            {selectedTopic.subTopics.map((sub, idx) => (
              <button
                key={sub.title}
                onClick={() => setActiveTabIndex(idx)}
                style={{
                  padding: "0.75rem 1.25rem",
                  background: "transparent",
                  border: "none",
                  borderBottom: activeTabIndex === idx ? "2px solid var(--accent)" : "2px solid transparent",
                  color: activeTabIndex === idx ? "var(--text-primary)" : "var(--text-secondary)",
                  fontWeight: activeTabIndex === idx ? 600 : 500,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s"
                }}
              >
                {sub.title}
              </button>
            ))}
          </div>
        )}

        {(() => {
          const currentView = selectedTopic.subTopics && selectedTopic.subTopics.length > 0 
            ? selectedTopic.subTopics[activeTabIndex] 
            : selectedTopic;

          return (
            <>
              {currentView.description && currentView !== selectedTopic && (
                <p style={{ color: "var(--text-primary)", fontSize: "1rem", marginBottom: "1.5rem", padding: "1rem", backgroundColor: "var(--bg-card)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
                  {currentView.description}
                </p>
              )}

              {currentView.youtubeVideoId && (
                <div style={{ marginBottom: "2.5rem" }}>
                  <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>🎬 Quick Video Intro</h2>
                  <VideoEmbed video={{ id: "vid-" + activeTabIndex, title: currentView.title, youtubeId: currentView.youtubeVideoId, description: currentView.description }} />
                </div>
              )}

              {currentView.codeSnippet && (
                <div style={{ marginBottom: "2.5rem" }}>
                  <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>💻 Code Example</h2>
                  <CodeBlock code={currentView.codeSnippet} language={currentView.codeLanguage || "tsx"} filename={currentView.title} />
                </div>
              )}
            </>
          );
        })()}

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
            <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(selectedTopic.title + " tutorial")}`} target="_blank" rel="noopener noreferrer" className="sidebar-link" style={{ borderRadius: "var(--radius-sm)" }}>
              🎬 YouTube Tutorials for {selectedTopic.title}
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-content">
      {/* Header */}
      <div className="section-title">
        <h1>📚 <span className="title-gradient">Topics</span></h1>
        <p>Everything you need to master React &amp; Next.js — from fundamentals to advanced patterns.</p>
      </div>

      {/* Search */}
      <div className="search-bar">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path strokeLinecap="round" d="m21 21-4.35-4.35"/>
        </svg>
        <input
          placeholder="Search topics…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search topics"
        />
      </div>



      {/* Grid */}
      {filtered.length === 0 ? (
        <p style={{ color: "var(--text-muted)", textAlign: "center", marginTop: "3rem" }}>
          No topics found. Try a different search.
        </p>
      ) : (
        <div className="grid-3">
          {filtered.map((topic) => (
            <div 
              key={topic.slug} 
              className="card" 
              style={{ display: "block", cursor: "pointer" }}
              onClick={() => {
                setActiveTabIndex(0);
                setSelectedTopicSlug(topic.slug);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTabIndex(0);
                  setSelectedTopicSlug(topic.slug);
                }
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "0.65rem" }}>{topic.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.4rem" }}>{topic.title}</div>
              <div className="line-clamp-2" style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                {topic.description}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.75rem" }}>
                {topic.tags?.map((tag) => (
                  <span key={tag} className="badge badge-indigo">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
