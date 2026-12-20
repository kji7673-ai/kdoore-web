import type { Metadata } from 'next';
import NewsListView from '@/components/NewsListView';
import {
  NEWS_CATEGORIES,
  getDailyIndustryNews,
  getKdooreNewsList,
  type NewsCategory,
} from '@/lib/kdoore-news';

export const metadata: Metadata = {
  title: '케이두레 사업 소식 | 건물종합관리 · 정부지원 안내',
  description:
    '주식회사 케이두레의 시설유지관리(FM), 경비·보안, 위생방역, 안전보건관리계획 및 사회적기업·ESG 지원 소식을 확인하세요.',
};

export const dynamic = 'force-dynamic';

function parseCategoryParam(
  rawCategory: string | undefined
): NewsCategory | '전체' {
  if (!rawCategory) return '전체';
  const trimmed = rawCategory.trim();
  if (NEWS_CATEGORIES.includes(trimmed as NewsCategory)) {
    return trimmed as NewsCategory;
  }
  return '전체';
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; category?: string; q?: string }>;
}) {
  const resolvedParams = await searchParams;
  const initialTab = resolvedParams.tab === 'industry' ? 'industry' : 'official';
  const initialCategory = parseCategoryParam(resolvedParams.category);
  const initialQuery =
    typeof resolvedParams.q === 'string' ? resolvedParams.q : '';

  const [items, industryNews] = await Promise.all([
    getKdooreNewsList(),
    getDailyIndustryNews(),
  ]);

  return (
    <NewsListView
      items={items}
      industryNews={industryNews}
      initialTab={initialTab}
      initialCategory={initialCategory}
      initialQuery={initialQuery}
    />
  );
}
