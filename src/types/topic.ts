export interface Topic {
  slug: string;
  title: string;
  description: string;
  icon?: string;
  tags?: string[];
  youtubeVideoId?: string;
  codeSnippet?: string;
  codeLanguage?: string;
  subTopics?: {
    title: string;
    description?: string;
    youtubeVideoId?: string;
    codeSnippet?: string;
    codeLanguage?: string;
  }[];
}
