// App metadata
export const SITE_NAME = "DevHub";
export const SITE_DESCRIPTION = "Your go-to resource for web development topics, projects, snippets, and interview prep.";
export const SITE_URL = "https://devhub.dev";

// Navigation
export const NAV_LINKS = [
  { href: "/topics", label: "Topics" },
  { href: "/projects", label: "Projects" },
  { href: "/videos", label: "Videos" },
  { href: "/blogs", label: "Blogs" },
  { href: "/snippets", label: "Snippets" },
  { href: "/interview", label: "Interview" },
  { href: "/open-source", label: "Open Source" },
] as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 12;

// Difficulty levels
export const DIFFICULTY_LEVELS = ["Easy", "Medium", "Hard"] as const;

// Supported code languages for snippets
export const SUPPORTED_LANGUAGES = [
  "javascript",
  "typescript",
  "python",
  "html",
  "css",
  "bash",
  "json",
  "markdown",
] as const;

// External links
export const GITHUB_URL = "https://github.com";
export const TWITTER_URL = "https://twitter.com";
