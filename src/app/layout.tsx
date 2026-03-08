import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: {
    default: "ReactNext Hub – Learn React & Next.js",
    template: "%s | ReactNext Hub",
  },
  description:
    "The ultimate learning hub for React and Next.js developers. Topics, projects, videos, code snippets, interview prep and open-source resources — all in one place.",
  keywords: ["React", "Next.js", "JavaScript", "TypeScript", "Web Development", "Tutorials"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="layout-shell with-sidebar">
          <Navbar />
          <Sidebar />
          <div className="main-content">
            {children}
            <footer className="footer">
              <p>
                Built with ❤️ for developers &nbsp;·&nbsp;{" "}
                <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">Next.js</a>
                {" "}+{" "}
                <a href="https://react.dev" target="_blank" rel="noopener noreferrer">React</a>
              </p>
              <p style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "var(--text-secondary)", fontStyle: "italic" }}>
                More details will come soon across all pages! Stay tuned for updates.
              </p>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
