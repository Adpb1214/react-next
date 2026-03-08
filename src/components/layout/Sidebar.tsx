"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  {
    label: "Learn",
    links: [
      { href: "/",            icon: "🏠", label: "Home" },
      { href: "/topics",      icon: "📚", label: "Topics" },
      { href: "/projects",    icon: "🚀", label: "Projects" },
    ],
  },
  {
    label: "Architecture",
    links: [
      { href: "/folder-structure/redux",       icon: "🏗️", label: "Redux Setup" },
      { href: "/folder-structure/react-query", icon: "🔥", label: "React Query Setup" },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: "/videos",      icon: "🎬", label: "Videos", badge: "New" },
      { href: "/blogs",       icon: "✍️",  label: "Blogs" },
      { href: "/snippets",    icon: "💡", label: "Snippets" },
    ],
  },
  {
    label: "Career",
    links: [
      { href: "/interview",   icon: "🎯", label: "Interview Prep" },
      { href: "/jobs",        icon: "💼", label: "Job Vacancies", badge: "New" },
      { href: "/open-source", icon: "🌐", label: "Open Source" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const handleOverlayClick = () => {
    const sidebar = document.getElementById("app-sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    sidebar?.classList.remove("mobile-open");
    overlay?.classList.remove("mobile-open");
  };

  return (
    <>
      {/* Overlay for mobile */}
      <div
        id="sidebar-overlay"
        className="sidebar-overlay"
        onClick={handleOverlayClick}
        aria-hidden="true"
      />

      <nav id="app-sidebar" className="sidebar" aria-label="Main navigation">
        {sections.map((section) => (
          <div key={section.label}>
            <div className="sidebar-section-label">{section.label}</div>
            {section.links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`sidebar-link ${isActive ? "active" : ""}`}
                  onClick={() => {
                    // Close on mobile after click
                    const sidebar = document.getElementById("app-sidebar");
                    const overlay = document.getElementById("sidebar-overlay");
                    sidebar?.classList.remove("mobile-open");
                    overlay?.classList.remove("mobile-open");
                  }}
                >
                  <span className="sidebar-icon" aria-hidden="true">{link.icon}</span>
                  <span>{link.label}</span>
                  {"badge" in link && link.badge && (
                    <span className="sidebar-badge">{link.badge}</span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}

        {/* Bottom resources */}
        <div style={{ marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
          <a
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-link"
          >
            <span className="sidebar-icon">⚛️</span>
            <span>React Docs</span>
          </a>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-link"
          >
            <span className="sidebar-icon">▲</span>
            <span>Next.js Docs</span>
          </a>
        </div>
      </nav>
    </>
  );
}
