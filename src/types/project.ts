export interface Project {
  slug: string;
  title: string;
  description: string;
  tags?: string[];
  githubUrl?: string;
  liveUrl?: string;
  coverImage?: string;
}
