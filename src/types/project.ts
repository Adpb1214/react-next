export interface Project {
  slug: string;
  title: string;
  description: string;
  tags?: string[];
  features?: string[];
  concepts?: string[];
  githubUrl?: string; // Optional if existing needed
  liveUrl?: string;   // Optional if existing needed
  coverImage?: string;
}
