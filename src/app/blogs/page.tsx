import { blogs } from "@/data/blogs";

export const metadata = {
  title: "Blogs",
  description: "Handpicked articles from Dan Abramov, Kent C. Dodds, Josh Comeau, Matt Pocock, and more.",
};

export default function BlogsPage() {
  return (
    <main className="page-content">
      <div className="section-title">
        <h1>✍️ <span className="title-gradient">Blogs &amp; Articles</span></h1>
        <p>
          Must-read articles from top React &amp; JavaScript developers — Dan Abramov, Kent C. Dodds, Josh Comeau, Matt Pocock, and more.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {blogs.map((blog) => (
          <a
            key={blog.id}
            href={blog.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <div className="flex items-center justify-between gap-3" style={{ flexWrap: "wrap" }}>
              <div style={{ fontWeight: 700, fontSize: "1rem" }}>{blog.title}</div>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ color: "var(--text-muted)", flexShrink: 0 }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{blog.excerpt}</p>
            <div className="flex items-center gap-3" style={{ marginTop: "0.25rem", flexWrap: "wrap" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                {blog.tags?.map((t) => (
                  <span key={t} className="badge badge-indigo">{t}</span>
                ))}
              </div>
              {blog.publishedAt && (
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginLeft: "auto" }}>
                  {new Date(blog.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
