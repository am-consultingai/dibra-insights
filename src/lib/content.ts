import i18n from '../i18n';
import { type ArticleContent, type ArticleMetadata } from '../content/types';

// Use Vite's glob import to get all markdown files
const driveFiles = import.meta.glob('../content/*.md', { query: '?raw', eager: true });

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\n([\s\S]+?)\n---/);
  if (!match) return { data: {} as any, content: raw };

  const yamlBlock = match[1];
  const content = raw.slice(match[0].length).trim();
  
  const data: any = {};
  yamlBlock.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex !== -1) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();
      
      // Remove quotes if present
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      }
      // Handle numbers
      if (!isNaN(value as any) && value !== '' && !value.includes('-')) {
        (data as any)[key] = Number(value);
      } else {
        (data as any)[key] = value;
      }
    }
  });

  return { data, content };
}

export function getAllDrivesMeta(): ArticleMetadata[] {
  const lang = i18n.language || 'he';
  const suffix = lang === 'en' ? '' : `.${lang}`;
  
  const filteredFiles = Object.keys(driveFiles).filter(key => {
    if (lang === 'he') {
      return key.includes('.he.md');
    } else {
      // Default to .md files which are English
      return !key.includes('.he.md');
    }
  });

  return filteredFiles
    .map((key: string) => {
      const file: any = driveFiles[key];
      const { data } = parseFrontmatter(file.default);
      return data as ArticleMetadata;
    })
    .sort((a, b) => a.drive - b.drive);
}

export function getDriveContent(num: number): ArticleContent | null {
  const lang = i18n.language || 'he';
  const suffix = lang === 'he' ? '.he' : '';
  
  const fileKey = Object.keys(driveFiles).find(key => key.includes(`drive-${num}${suffix}.md`));
  if (!fileKey) {
    // Fallback to non-suffix version if specific language version not found
    const fallbackKey = Object.keys(driveFiles).find(key => key.includes(`drive-${num}.md`));
    if (!fallbackKey) return null;
    const file: any = driveFiles[fallbackKey];
    const { data, content } = parseFrontmatter(file.default);
    return { ...(data as ArticleMetadata), body: content };
  }

  const file: any = driveFiles[fileKey];
  const { data, content } = parseFrontmatter(file.default);
  return {
    ...(data as ArticleMetadata),
    body: content,
  };
}
