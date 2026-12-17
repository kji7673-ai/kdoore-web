import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsDetailView from '@/components/NewsDetailView';
import {
  extractLexicalText,
  getKdooreNewsById,
  getKdooreNewsList,
} from '@/lib/kdoore-news';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = await getKdooreNewsById(id);

  if (!item) {
    return {
      title: '소식을 찾을 수 없습니다 | 케이두레',
      description: '요청하신 케이두레 사업 소식을 찾을 수 없습니다.',
    };
  }

  const richPlain = extractLexicalText(item.richContent);
  const rawDescription = item.summary || richPlain;
  const description =
    rawDescription.length > 160
      ? `${rawDescription.slice(0, 157)}...`
      : rawDescription || '주식회사 케이두레 사업 소식 상세 안내입니다.';

  const title = `${item.title} | 케이두레 사업 소식`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ['/api/og'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/api/og'],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [item, allItems] = await Promise.all([
    getKdooreNewsById(id),
    getKdooreNewsList(),
  ]);

  if (!item) {
    notFound();
  }

  const sameCategory = allItems.filter(
    (candidate) =>
      candidate.id !== item.id &&
      candidate.slug !== item.slug &&
      candidate.category === item.category
  );
  const otherCategories = allItems.filter(
    (candidate) =>
      candidate.id !== item.id &&
      candidate.slug !== item.slug &&
      candidate.category !== item.category
  );
  const relatedItems = [...sameCategory, ...otherCategories].slice(0, 3);

  return <NewsDetailView item={item} relatedItems={relatedItems} />;
}
