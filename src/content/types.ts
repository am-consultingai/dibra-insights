export type ArticleStatus = 'published' | 'coming_soon';

export interface ArticleMetadata {
  drive: number; // Keep data key as 'drive' to avoid renaming markdown frontmatter for now
  title: string;
  status: ArticleStatus;
  publishedAt: string;
  readingMinutes: number;
  author?: string;
  dek: string;
  hookToNext?: string;
}

export interface ArticleContent extends ArticleMetadata {
  body: string;
}
