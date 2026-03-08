"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggle = () => {
    const sidebar = document.getElementById("app-sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    sidebar?.classList.toggle("mobile-open");
    overlay?.classList.toggle("mobile-open");
    setSidebarOpen((v) => !v);
  };

  return (
    <header className="navbar" role="banner">
      {/* Hamburger */}
      <button
        className="hamburger-btn"
        onClick={toggle}
        aria-label="Toggle navigation"
        aria-expanded={sidebarOpen}
      >
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          {sidebarOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Logo */}
      <Link href="/" className="navbar-logo" aria-label="ReactNext Hub Home">
        <span className="navbar-logo-icon">⚛️</span>
        ReactNext Hub
      </Link>

      <div className="navbar-spacer" />

      {/* Search */}
      <div className="navbar-search" role="search">
        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <path strokeLinecap="round" d="m21 21-4.35-4.35" />
        </svg>
        <input placeholder="Search topics, snippets…" aria-label="Search" />
      </div>

    </header>
  );
}
