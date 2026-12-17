export type NewsCategory =
  | '사업소식'
  | '안전·품질'
  | '정부지원·ESG'
  | '수주·인증';

export const NEWS_CATEGORIES: readonly NewsCategory[] = [
  '사업소식',
  '안전·품질',
  '정부지원·ESG',
  '수주·인증',
] as const;

export interface NewsItem {
  id: string;
  slug: string;
  category: NewsCategory;
  title: string;
  summary: string;
  highlights: string[];
  impactNote: string;
  keywords: string[];
  date: string;
  sourceLabel: string;
  richContent?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Safely extract plain text from Payload Lexical JSON (or string) without ever
 * returning "[object Object]".
 */
export function extractLexicalText(richContent: unknown): string {
  if (!richContent) return '';
  if (typeof richContent === 'string') {
    return richContent.replace(/\s+/g, ' ').trim();
  }
  if (!isRecord(richContent)) {
    return '';
  }

  const collected: string[] = [];

  function walk(node: unknown): void {
    if (!node) return;
    if (typeof node === 'string') {
      const trimmed = node.trim();
      if (trimmed) collected.push(trimmed);
      return;
    }
    if (Array.isArray(node)) {
      for (const child of node) {
        walk(child);
      }
      return;
    }
    if (!isRecord(node)) return;

    if (typeof node.text === 'string') {
      const trimmed = node.text.trim();
      if (trimmed) collected.push(trimmed);
    }
    if (Array.isArray(node.children)) {
      walk(node.children);
    }
    if (isRecord(node.root)) {
      walk(node.root);
    }
  }

  walk(richContent);
  return collected.join(' ').replace(/\s+/g, ' ').trim();
}

export function getNewsCategoryCounts(
  items: readonly NewsItem[]
): Record<NewsCategory | '전체', number> {
  const counts: Record<NewsCategory | '전체', number> = {
    전체: items.length,
    사업소식: 0,
    '안전·품질': 0,
    '정부지원·ESG': 0,
    '수주·인증': 0,
  };

  for (const item of items) {
    if (item.category in counts) {
      counts[item.category] += 1;
    }
  }

  return counts;
}

export function formatNewsDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}
