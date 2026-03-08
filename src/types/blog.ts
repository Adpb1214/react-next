export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  publishedAt: string;
  tags?: string[];
  coverImage?: string;
}
