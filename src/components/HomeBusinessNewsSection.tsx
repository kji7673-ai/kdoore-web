import Link from 'next/link';
import { ArrowRight, Building2, Calendar, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import type { IndustryNewsItem } from '@/lib/kdoore-news';
import {
  NEWS_CATEGORIES,
  formatNewsDate,
  getNewsCategoryCounts,
  type NewsCategory,
  type NewsItem,
} from '@/lib/kdoore-news-shared';

export interface HomeBusinessNewsSectionProps {
  items?: NewsItem[];
  industryNews?: IndustryNewsItem[];
}

const CATEGORY_BADGE_STYLES: Record<NewsCategory, string> = {
  사업소식: 'border-[#0055CC]/20 bg-[#0055CC]/10 text-[#0055CC]',
  '안전·품질': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  '정부지원·ESG': 'border-amber-200 bg-amber-50 text-amber-900',
  '수주·인증': 'border-[#0A2540]/20 bg-[#0A2540]/10 text-[#0A2540]',
};

const CATEGORY_CHIP_HOVER: Record<NewsCategory, string> = {
  사업소식: 'hover:border-[#0055CC] hover:bg-[#0055CC] hover:text-white',
  '안전·품질': 'hover:border-emerald-700 hover:bg-emerald-700 hover:text-white',
  '정부지원·ESG': 'hover:border-amber-800 hover:bg-amber-800 hover:text-white',
  '수주·인증': 'hover:border-[#0A2540] hover:bg-[#0A2540] hover:text-white',
};

const CORE_HIGHLIGHT_KEYWORDS = new Set([
  '건물종합관리',
  '시설유지관리',
  '사회적기업',
  '안전보건관리계획',
]);

export default function HomeBusinessNewsSection({
  items = [],
  industryNews = [],
}: HomeBusinessNewsSectionProps) {
  const visibleItems = items.slice(0, 6);
  const countsByCategory = getNewsCategoryCounts(items);

  const latestDate = items.reduce<string | null>((max, item) => {
    if (!max || item.date > max) return item.date;
    return max;
  }, null);

  return (
    <section
      className="w-full border-t border-b border-apple-hairline bg-apple-canvas-parchment"
      aria-label="케이두레 사업 소식"
    >
      <div className="container-wide py-16 md:py-24">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <span className="section-badge mb-3">BUSINESS NEWS</span>
            <h2 className="text-apple-display-lg font-bold text-apple-ink tracking-tight">
              케이두레 사업 소식
            </h2>
            <p className="mt-3 max-w-2xl text-apple-body text-apple-ink-muted-80">
              시설유지관리(FM), 경비·보안, 위생방역·저수조 관리부터 인증 사회적기업 공공기관 우선구매 및
              ESG 경영 지원까지 케이두레의 최신 현장 소식을 전해드립니다.
            </p>

            {/* Operational status badges */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0A2540]/20 bg-white px-3 py-1 font-semibold text-[#0A2540]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                건물종합관리 전문 안내
              </span>
              {latestDate && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-apple-divider-soft bg-white px-3 py-1 font-medium text-apple-ink-muted-80">
                  <Calendar className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                  최근 등록 {formatNewsDate(latestDate)}
                </span>
              )}
              <span className="rounded-full border border-apple-divider-soft bg-white px-3 py-1 font-semibold text-apple-ink">
                전체 소식 {items.length}건
              </span>
            </div>

            {/* Category count chips */}
            <div
              className="mt-3.5 flex flex-wrap items-center gap-2"
              aria-label="사업 소식 카테고리 바로가기"
            >
              {NEWS_CATEGORIES.map((category) => (
                <Link
                  key={category}
                  href={`/news?category=${encodeURIComponent(category)}`}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] ${CATEGORY_BADGE_STYLES[category]} ${CATEGORY_CHIP_HOVER[category]}`}
                >
                  <span>{category}</span>
                  <span className="rounded-full bg-white/85 px-1.5 py-0.5 text-[11px] font-bold text-[#1D1D1F]">
                    {countsByCategory[category] ?? 0}건
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/news?tab=industry"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#0055CC] bg-white px-6 py-3 text-[15px] font-semibold text-[#0055CC] transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#0055CC] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>오늘의 업계 동향</span>
            </Link>
            <Link
              href="/news"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#0A2540] px-7 py-3 text-[15px] font-semibold text-white transition-all motion-safe:hover:-translate-y-0.5 hover:bg-[#0055CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
            >
              <span>전체 소식 보기</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-8 h-px w-full bg-apple-divider-soft" aria-hidden="true" />

        {/* Summary Cards */}
        {visibleItems.length === 0 ? (
          <div className="mt-8 rounded-apple-lg border border-dashed border-apple-hairline bg-white p-10 text-center">
            <p className="text-sm font-medium text-apple-ink-muted-80">
              현재 등록된 사업 소식이 없습니다.
            </p>
            <Link
              href="/news"
              className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#0055CC] px-4 py-2 text-xs font-semibold text-[#0055CC] transition-colors hover:bg-[#0055CC] hover:text-white"
            >
              사업 소식 페이지로 이동
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const targetHref = `/news/${encodeURIComponent(item.slug || item.id)}`;
              return (
                <Link
                  key={item.id}
                  href={targetHref}
                  className="group flex min-w-0 flex-col justify-between rounded-apple-lg border border-apple-divider-soft bg-white p-5 transition-all duration-200 motion-safe:hover:-translate-y-1 hover:border-[#0055CC] hover:shadow-[0_12px_28px_rgba(10,37,64,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:p-6"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${CATEGORY_BADGE_STYLES[item.category]}`}
                        >
                          {item.category}
                        </span>
                        {latestDate && item.date === latestDate && (
                          <span className="inline-flex items-center rounded-full bg-[#0A2540] px-2 py-0.5 text-[10px] font-bold text-white">
                            최신
                          </span>
                        )}
                      </div>
                      <time
                        dateTime={item.date}
                        className="text-xs font-medium text-apple-ink-muted-60"
                      >
                        {formatNewsDate(item.date)}
                      </time>
                    </div>

                    <h3 className="mt-3 line-clamp-2 break-words text-[17px] font-bold leading-[1.45] text-apple-ink transition-colors group-hover:text-[#0055CC]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 line-clamp-2 break-words text-sm leading-[1.65] text-apple-ink-muted-80">
                      {item.summary}
                    </p>

                    {item.keywords.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {item.keywords.slice(0, 4).map((kw) => {
                          const isCore = CORE_HIGHLIGHT_KEYWORDS.has(kw);
                          return (
                            <span
                              key={kw}
                              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                                isCore
                                  ? 'border border-[#0055CC]/20 bg-[#0055CC]/[0.06] font-semibold text-[#0055CC]'
                                  : 'bg-apple-canvas-parchment text-apple-ink-muted-80'
                              }`}
                            >
                              #{kw}
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {item.impactNote && (
                      <div className="mt-3.5 rounded-apple-sm border border-apple-divider-soft bg-apple-surface-pearl px-3 py-2 text-xs leading-relaxed text-apple-ink-muted-80">
                        <span className="mr-1.5 font-bold text-[#0A2540]">실무 포인트</span>
                        <span className="line-clamp-1 break-words">{item.impactNote}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-apple-divider-soft pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 truncate font-semibold text-apple-ink-muted-80">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-[#0055CC]" aria-hidden="true" />
                      <span className="truncate">{item.sourceLabel}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0055CC] transition-transform motion-safe:group-hover:translate-x-0.5">
                      <span>자세히 보기</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Daily Auto-Updated Industry News Preview */}
        {industryNews.length > 0 && (
          <div className="mt-10 rounded-apple-lg border border-[#0055CC]/20 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0055CC]/20 bg-[#0055CC]/5 px-3 py-1 text-xs font-semibold text-[#0055CC]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  매일 자동 업데이트
                </span>
                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-apple-ink sm:text-2xl">
                  오늘의 업계 동향
                </h3>
                <p className="mt-1 text-sm text-apple-ink-muted-80">
                  건물종합관리 · 시설유지 · 중대재해 안전 · 사회적기업 관련 최신 외부 뉴스
                </p>
              </div>
              <Link
                href="/news?tab=industry"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0055CC] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#003D99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:text-sm"
              >
                <span>업계 동향 전체 보기</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {industryNews.slice(0, 3).map((news) => (
                <a
                  key={news.id}
                  href={news.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-col justify-between rounded-apple-md border border-apple-divider-soft bg-apple-surface-pearl p-4 transition-all hover:border-[#0055CC] hover:bg-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                >
                  <div className="min-w-0">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${CATEGORY_BADGE_STYLES[news.category]}`}
                      >
                        {news.category}
                      </span>
                      <time
                        dateTime={news.date}
                        className="inline-flex items-center gap-1 text-xs text-apple-ink-muted-60"
                      >
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {formatNewsDate(news.date)}
                      </time>
                    </div>
                    <h4 className="line-clamp-2 break-words text-sm font-bold leading-snug text-apple-ink transition-colors group-hover:text-[#0055CC] sm:text-[15px]">
                      {news.title}
                    </h4>
                  </div>

                  <div className="mt-4 flex min-h-[36px] items-center justify-between gap-2 border-t border-apple-divider-soft pt-2.5 text-xs">
                    <span className="truncate font-medium text-apple-ink-muted-80">
                      {news.sourceLabel}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0055CC]">
                      원문 보기
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span className="sr-only"> (새 창 열림)</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
