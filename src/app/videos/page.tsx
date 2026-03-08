import { videos } from "@/data/videos";

export const metadata = {
  title: "Video Tutorials",
  description: "Curated YouTube tutorials from Fireship, Traversy Media, Jack Herrington, and more.",
};

export default function VideosPage() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>🎬 <span className="title-gradient">Video Tutorials</span></h1>
        <p>
          Handpicked YouTube tutorials from the best React &amp; Next.js educators — Fireship, Jack Herrington, Dave Gray, and more.
        </p>
      </div>

      <div className="grid-3">
        {videos.map((video) => (
          <a
            key={video.id}
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            style={{ display: "block" }}
          >
            <div style={{
              position: "relative", aspectRatio: "16/9",
              borderRadius: "var(--radius-sm)", overflow: "hidden",
              marginBottom: "0.9rem", background: "#000",
            }}>
              <img
                src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                alt={video.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                loading="lazy"
              />
              <div style={{
                position: "absolute", inset: 0, display: "flex",
                alignItems: "center", justifyContent: "center",
                background: "rgba(0,0,0,0.25)",
              }}>
                <div style={{
                  width: 46, height: 46, borderRadius: "50%",
                  background: "rgba(255,255,255,0.92)", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
                }}>
                  <span style={{ fontSize: "1.1rem", marginLeft: 3 }}>▶</span>
                </div>
              </div>
            </div>
            <div style={{ fontWeight: 700, fontSize: "0.9rem", lineHeight: 1.45, marginBottom: "0.4rem" }} className="line-clamp-2">
              {video.title}
            </div>
            {video.description && (
              <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: 1.6 }} className="line-clamp-2">
                {video.description}
              </div>
            )}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginTop: "0.65rem" }}>
              {video.tags?.map((t) => (
                <span key={t} className="badge badge-cyan">{t}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
