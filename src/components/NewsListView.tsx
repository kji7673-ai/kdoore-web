'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  Droplets,
  ExternalLink,
  MessageSquareText,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users2,
  Wrench,
} from 'lucide-react';
import type { IndustryNewsItem } from '@/lib/kdoore-news';
import {
  NEWS_CATEGORIES,
  formatNewsDate,
  getNewsCategoryCounts,
  type NewsCategory,
  type NewsItem,
} from '@/lib/kdoore-news-shared';

export type NewsTab = 'official' | 'industry';

export interface NewsListViewProps {
  items: NewsItem[];
  industryNews?: IndustryNewsItem[];
  initialTab?: NewsTab;
  initialCategory?: NewsCategory | '전체';
  initialQuery?: string;
}

const CATEGORIES: readonly (NewsCategory | '전체')[] = [
  '전체',
  ...NEWS_CATEGORIES,
];

const CATEGORY_META: Record<
  NewsCategory,
  { badgeClass: string; subtitle: string }
> = {
  사업소식: {
    badgeClass: 'border-[#0055CC]/20 bg-[#0055CC]/10 text-[#0055CC]',
    subtitle: '시설유지관리(FM) · 위생미화 · 방역·저수조',
  },
  '안전·품질': {
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    subtitle: '안전보건관리계획 · Daily TBM · ISO 품질경영',
  },
  '정부지원·ESG': {
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-900',
    subtitle: '사회적기업 · 우선구매 · ESG 가치 실현',
  },
  '수주·인증': {
    badgeClass: 'border-[#0A2540]/20 bg-[#0A2540]/10 text-[#0A2540]',
    subtitle: '경비보안 · 근로자파견 · 대외 인증 및 수상',
  },
};

const CORE_HIGHLIGHT_KEYWORDS = new Set([
  '건물종합관리',
  '시설유지관리',
  '사회적기업',
  '안전보건관리계획',
]);

const CORE_SERVICES_QUICK_LINKS = [
  {
    title: '시설유지관리 (FM)',
    desc: '기계·전기·소방 예방점검 및 통합 유지보수',
    href: '/services',
    icon: Wrench,
  },
  {
    title: '경비·보안 / CCTV 관제',
    desc: '출입통제 및 24시간 예방 보안 운영',
    href: '/services',
    icon: Shield,
  },
  {
    title: '환경미화 · 전문 소독방역',
    desc: '건물 위생관리 및 법정 의무 방역·해충방제',
    href: '/services',
    icon: Sparkles,
  },
  {
    title: '법정 저수조 위생관리',
    desc: '반기별 고압세척 · 소독 및 수질검사 대행',
    href: '/services',
    icon: Droplets,
  },
  {
    title: '맞춤형 근로자파견 · 정부지원',
    desc: '인증 사회적기업 우선구매 및 ESG 가치 실현 지원',
    href: '/gov-support',
    icon: Users2,
  },
  {
    title: '두레몰 B2B 전용 납품',
    desc: '사회적기업 전용 위생·안전용품·근무복 B2B 공급',
    href: '/dooremall',
    icon: ShoppingBag,
  },
] as const;

export default function NewsListView({
  items,
  industryNews = [],
  initialTab = 'official',
  initialCategory = '전체',
  initialQuery = '',
}: NewsListViewProps) {
  const [activeTab, setActiveTab] = useState<NewsTab>(initialTab);
  const [selectedCategory, setSelectedCategory] = useState<
    NewsCategory | '전체'
  >(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const topTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const topSwitcherRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (activeTab === 'industry') {
      params.set('tab', 'industry');
    } else {
      params.delete('tab');
    }
    if (selectedCategory !== '전체') {
      params.set('category', selectedCategory);
    } else {
      params.delete('category');
    }
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      params.set('q', trimmedQuery);
    } else {
      params.delete('q');
    }
    const nextSearch = params.toString();
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [activeTab, selectedCategory, query]);

  const handleSwitchMainTab = (nextTab: NewsTab, shouldScroll = false) => {
    if (nextTab !== activeTab) {
      setActiveTab(nextTab);
      setSelectedCategory('전체');
      setQuery('');
    }
    if (shouldScroll && topSwitcherRef.current) {
      topSwitcherRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTopTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const tabOrder: NewsTab[] = ['official', 'industry'];
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabOrder.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabOrder.length) % tabOrder.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = tabOrder.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      handleSwitchMainTab(tabOrder[nextIndex]);
      topTabRefs.current[nextIndex]?.focus();
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % CATEGORIES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = CATEGORIES.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      setSelectedCategory(CATEGORIES[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const counts = useMemo(() => getNewsCategoryCounts(items), [items]);

  const industryCounts = useMemo<Record<NewsCategory | '전체', number>>(() => {
    const base: Record<NewsCategory | '전체', number> = {
      전체: industryNews.length,
      사업소식: 0,
      '안전·품질': 0,
      '정부지원·ESG': 0,
      '수주·인증': 0,
    };
    for (const news of industryNews) {
      base[news.category] = (base[news.category] ?? 0) + 1;
    }
    return base;
  }, [industryNews]);

  const activeCounts = activeTab === 'official' ? counts : industryCounts;

  const latestDate = useMemo(
    () =>
      items.reduce<string | null>((max, item) => {
        if (!max || item.date > max) return item.date;
        return max;
      }, null),
    [items]
  );

  const latestIndustryDate = useMemo(
    () =>
      industryNews.reduce<string | null>((max, item) => {
        if (!max || item.date > max) return item.date;
        return max;
      }, null),
    [industryNews]
  );

  const filteredItems = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) {
        return false;
      }
      if (!qLower) return true;
      const fields = [
        item.title,
        item.summary,
        item.impactNote,
        item.sourceLabel,
        item.category,
        ...item.highlights,
        ...item.keywords,
      ];
      return fields.some((field) => field.toLowerCase().includes(qLower));
    });
  }, [items, selectedCategory, query]);

  const filteredIndustryItems = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return industryNews.filter((news) => {
      if (selectedCategory !== '전체' && news.category !== selectedCategory) {
        return false;
      }
      if (!qLower) return true;
      const fields = [news.title, news.sourceLabel, news.category, news.date];
      return fields.some((field) => field.toLowerCase().includes(qLower));
    });
  }, [industryNews, selectedCategory, query]);

  const hasActiveFilter = query.trim().length > 0 || selectedCategory !== '전체';

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('전체');
  };

  return (
    <div className="min-h-screen bg-apple-canvas">
      {/* Dark Navy Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A2540] via-[#102E4F] to-[#1A365D] pt-28 pb-16 text-white md:pt-32 md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#0055CC]/25 blur-3xl"
        />
        <div className="container-wide relative z-10 text-center">
          <span className="section-badge-dark mb-4">K-DOORE BUSINESS NEWS</span>
          <h1 className="text-apple-display-lg md:text-apple-hero-display font-bold tracking-tight text-white">
            케이두레 사업 소식
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-apple-lead text-[#CBD5E1]">
            건물종합관리, 시설유지관리(FM), 안전보건관리계획, 경비보안·위생방역 운영 사례와
            인증 사회적기업 우선구매·ESG 지원 소식을 한곳에서 확인하세요.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-4 py-10 sm:px-6 md:px-10 md:py-14">
        <div className="mx-auto max-w-[1280px] min-w-0 space-y-6">
          {/* Top-Level 2-Way Tab Switcher: Official News vs Daily Industry News */}
          <div
            ref={topSwitcherRef}
            role="tablist"
            aria-label="소식 유형 선택"
            className="grid scroll-mt-24 grid-cols-1 gap-3 rounded-apple-lg border border-apple-divider-soft bg-apple-surface-pearl p-2 sm:grid-cols-2"
          >
            <button
              ref={(el) => {
                topTabRefs.current[0] = el;
              }}
              type="button"
              role="tab"
              aria-selected={activeTab === 'official'}
              tabIndex={activeTab === 'official' ? 0 : -1}
              onClick={() => handleSwitchMainTab('official')}
              onKeyDown={(e) => handleTopTabKeyDown(e, 0)}
              className={`flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-apple-md px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:px-5 ${
                activeTab === 'official'
                  ? 'bg-[#0A2540] text-white shadow-sm'
                  : 'border border-apple-divider-soft bg-white text-apple-ink hover:border-[#0055CC]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    activeTab === 'official'
                      ? 'bg-white/15 text-[#BFDBFE]'
                      : 'bg-[#0A2540]/10 text-[#0A2540]'
                  }`}
                >
                  <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold sm:text-base">
                    케이두레 공식 소식
                  </div>
                  <p
                    className={`truncate text-xs ${
                      activeTab === 'official'
                        ? 'text-[#CBD5E1]'
                        : 'text-apple-ink-muted-60'
                    }`}
                  >
                    시설관리·안전보건·우선구매 공식 안내
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                  activeTab === 'official'
                    ? 'bg-white/20 text-white'
                    : 'bg-apple-canvas-parchment text-apple-ink'
                }`}
              >
                {items.length}건
              </span>
            </button>

            <button
              ref={(el) => {
                topTabRefs.current[1] = el;
              }}
              type="button"
              role="tab"
              aria-selected={activeTab === 'industry'}
              tabIndex={activeTab === 'industry' ? 0 : -1}
              onClick={() => handleSwitchMainTab('industry')}
              onKeyDown={(e) => handleTopTabKeyDown(e, 1)}
              className={`flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-apple-md px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:px-5 ${
                activeTab === 'industry'
                  ? 'bg-[#0055CC] text-white shadow-sm'
                  : 'border border-apple-divider-soft bg-white text-apple-ink hover:border-[#0055CC]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    activeTab === 'industry'
                      ? 'bg-white/20 text-white'
                      : 'bg-[#0055CC]/10 text-[#0055CC]'
                  }`}
                >
                  <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-bold sm:text-base">
                    <span>오늘의 업계 동향</span>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        activeTab === 'industry'
                          ? 'bg-white/20 text-white'
                          : 'bg-[#0055CC]/10 text-[#0055CC]'
                      }`}
                    >
                      매일 업데이트
                    </span>
                  </div>
                  <p
                    className={`truncate text-xs ${
                      activeTab === 'industry'
                        ? 'text-blue-100'
                        : 'text-apple-ink-muted-60'
                    }`}
                  >
                    건물관리·시설안전·사회적기업 최신 보도
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                  activeTab === 'industry'
                    ? 'bg-white/20 text-white'
                    : 'bg-apple-canvas-parchment text-apple-ink'
                }`}
              >
                {industryNews.length}건
              </span>
            </button>
          </div>

          {/* Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-apple-lg border border-apple-divider-soft bg-apple-surface-pearl px-4 py-3.5 sm:px-5">
            {activeTab === 'official' ? (
              <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0A2540]/20 bg-white px-3.5 py-1.5 font-semibold text-[#0A2540]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                  케이두레 공식 사업 소식
                </span>
                <span className="rounded-full border border-apple-divider-soft bg-white px-3.5 py-1.5 font-semibold text-apple-ink">
                  총 소식 {items.length}건
                </span>
                {latestDate && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-apple-divider-soft bg-white px-3.5 py-1.5 font-medium text-apple-ink-muted-80">
                    <Calendar className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                    최신 등록 {formatNewsDate(latestDate)}
                  </span>
                )}
              </div>
            ) : (
              <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0055CC]/25 bg-white px-3.5 py-1.5 font-semibold text-[#0055CC]">
                  <Sparkles className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                  오늘의 업계 동향 · 매일 자동 업데이트
                </span>
                <span className="rounded-full border border-apple-divider-soft bg-white px-3.5 py-1.5 font-semibold text-apple-ink">
                  수집 기사 {industryNews.length}건
                </span>
                {latestIndustryDate && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-apple-divider-soft bg-white px-3.5 py-1.5 font-medium text-apple-ink-muted-80">
                    <Calendar className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                    최신 보도 {formatNewsDate(latestIndustryDate)}
                  </span>
                )}
              </div>
            )}

            <Link
              href="/inquiry"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[#0055CC] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#003D99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
            >
              <span>맞춤 상담 요청</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Category Tabs & Keyword Search */}
          <div className="flex flex-col gap-4 rounded-apple-lg border border-apple-divider-soft bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="사업 소식 카테고리 필터"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category, index) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedCategory(category)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:text-sm ${
                      isSelected
                        ? 'bg-[#0A2540] text-white'
                        : 'border border-apple-divider-soft bg-apple-surface-pearl text-apple-ink-muted-80 hover:border-[#0055CC] hover:text-[#0055CC]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white text-apple-ink-muted-60'
                      }`}
                    >
                      {activeCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex w-full min-w-0 items-center gap-2 lg:w-96">
              <label htmlFor="kdoore-news-search" className="sr-only">
                {activeTab === 'official'
                  ? '사업 소식 키워드 검색'
                  : '업계 동향 기사 검색'}
              </label>
              <div className="relative min-w-0 flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-apple-ink-muted-60"
                  aria-hidden="true"
                />
                <input
                  id="kdoore-news-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    activeTab === 'official'
                      ? '제목 · 키워드(FM, 방역, 우선구매 등) 검색'
                      : '기사 제목 · 언론사 · 분야(안전, 시설관리 등) 검색'
                  }
                  className="min-h-[44px] w-full min-w-0 rounded-full border border-apple-hairline bg-apple-surface-pearl py-2 pr-4 pl-10 text-sm text-apple-ink placeholder:text-apple-ink-muted-60 focus:border-[#0055CC] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                />
              </div>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1 rounded-full border border-apple-hairline bg-white px-3.5 text-xs font-semibold text-apple-ink-muted-80 transition-colors hover:border-[#0055CC] hover:text-[#0055CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>초기화</span>
                </button>
              )}
            </div>
          </div>

          {/* 2-Column Layout: News Cards + K-Doore Services Sidebar */}
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left: 2-Column Article Cards */}
            <div className="min-w-0 space-y-4 lg:col-span-8">
              {activeTab === 'official' ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-apple-ink">
                      {selectedCategory === '전체'
                        ? '전체 사업 소식'
                        : `${selectedCategory} (${CATEGORY_META[selectedCategory].subtitle})`}
                    </h2>
                    <span className="text-xs font-medium text-apple-ink-muted-60">
                      검색 결과 {filteredItems.length}건
                    </span>
                  </div>

                  {filteredItems.length === 0 ? (
                    <div className="rounded-apple-lg border border-dashed border-apple-hairline bg-apple-surface-pearl p-12 text-center">
                      <p className="text-sm font-semibold text-apple-ink">
                        선택한 조건에 맞는 사업 소식이 없습니다.
                      </p>
                      <p className="mt-1.5 text-xs text-apple-ink-muted-80">
                        다른 카테고리 탭을 선택하거나 검색어를 초기화해 보세요.
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#0A2540] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0055CC]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>필터 및 검색 초기화</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {filteredItems.map((item) => {
                        const meta = CATEGORY_META[item.category];
                        const detailHref = `/news/${encodeURIComponent(item.slug || item.id)}`;
                        return (
                          <article
                            key={item.id}
                            className="group flex min-w-0 flex-col justify-between rounded-apple-lg border border-apple-divider-soft bg-white p-5 transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:border-[#0055CC] hover:shadow-[0_12px_28px_rgba(10,37,64,0.08)]"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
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

                              <Link
                                href={detailHref}
                                className="mt-3 block rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                              >
                                <h3 className="line-clamp-2 break-words text-base font-bold leading-[1.45] text-apple-ink transition-colors group-hover:text-[#0055CC] sm:text-[17px]">
                                  {item.title}
                                </h3>
                              </Link>

                              <p className="mt-2.5 line-clamp-3 break-words text-sm leading-[1.65] text-apple-ink-muted-80">
                                {item.summary}
                              </p>

                              {item.keywords.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                  {item.keywords.slice(0, 5).map((kw) => {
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
                                  <span className="mr-1.5 font-bold text-[#0A2540]">
                                    실무 포인트
                                  </span>
                                  <span className="line-clamp-2 break-words">
                                    {item.impactNote}
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="mt-5 flex items-center justify-between gap-2 border-t border-apple-divider-soft pt-3.5 text-xs">
                              <span className="inline-flex items-center gap-1.5 truncate font-medium text-apple-ink-muted-60">
                                <Building2 className="h-3.5 w-3.5 shrink-0 text-[#0055CC]" aria-hidden="true" />
                                <span className="truncate">{item.sourceLabel}</span>
                              </span>
                              <Link
                                href={detailHref}
                                className="inline-flex min-h-[44px] shrink-0 items-center gap-1 font-semibold text-[#0055CC] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                              >
                                <span>자세히 보기</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-apple-ink">
                      {selectedCategory === '전체'
                        ? '오늘의 업계 동향 전체 기사'
                        : `${selectedCategory} 관련 업계 동향`}
                    </h2>
                    <span className="text-xs font-medium text-apple-ink-muted-60">
                      검색 결과 {filteredIndustryItems.length}건 · 클릭 시 원문(새 탭) 이동
                    </span>
                  </div>

                  {industryNews.length === 0 ? (
                    <div className="rounded-apple-lg border border-dashed border-apple-hairline bg-apple-surface-pearl p-12 text-center">
                      <p className="text-sm font-semibold text-apple-ink">
                        현재 외부 업계 동향 기사를 갱신 중입니다.
                      </p>
                      <p className="mt-1.5 text-xs text-apple-ink-muted-80">
                        잠시 후 다시 확인하시거나 케이두레 공식 사업 소식을 먼저 둘러보세요.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleSwitchMainTab('official')}
                        className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#0A2540] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0055CC]"
                      >
                        <span>케이두레 공식 소식 보기</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : filteredIndustryItems.length === 0 ? (
                    <div className="rounded-apple-lg border border-dashed border-apple-hairline bg-apple-surface-pearl p-12 text-center">
                      <p className="text-sm font-semibold text-apple-ink">
                        선택한 조건에 맞는 업계 동향 기사가 없습니다.
                      </p>
                      <p className="mt-1.5 text-xs text-apple-ink-muted-80">
                        다른 분야 탭을 선택하거나 검색어를 초기화해 보세요.
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#0A2540] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0055CC]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>필터 및 검색 초기화</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {filteredIndustryItems.map((news) => (
                        <a
                          key={news.id}
                          href={news.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-w-0 flex-col justify-between rounded-apple-lg border border-apple-divider-soft bg-apple-surface-pearl p-5 transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:border-[#0055CC] hover:bg-white hover:shadow-[0_12px_28px_rgba(10,37,64,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                        >
                          <div className="min-w-0">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                  CATEGORY_META[news.category].badgeClass
                                }`}
                              >
                                {news.category}
                              </span>
                              <time
                                dateTime={news.date}
                                className="inline-flex items-center gap-1 text-xs font-medium text-apple-ink-muted-60"
                              >
                                <Calendar className="h-3 w-3" aria-hidden="true" />
                                {formatNewsDate(news.date)}
                              </time>
                            </div>
                            <h3 className="line-clamp-2 break-words text-base font-bold leading-[1.45] text-apple-ink transition-colors group-hover:text-[#0055CC] sm:text-[17px]">
                              {news.title}
                            </h3>
                          </div>

                          <div className="mt-5 flex min-h-[44px] items-center justify-between gap-2 border-t border-apple-divider-soft pt-3 text-xs">
                            <span className="truncate font-semibold text-apple-ink-muted-80">
                              {news.sourceLabel}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0055CC]">
                              원문 보기
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span className="sr-only"> (새 창 열림)</span>
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Right Sidebar: Cross-Discovery Preview + 6 Core Services Quick Links + Consultation CTA */}
            <aside className="min-w-0 space-y-5 lg:col-span-4">
              {activeTab === 'official' && industryNews.length > 0 && (
                <div className="rounded-apple-lg border border-[#0055CC]/25 bg-[#0055CC]/[0.03] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0055CC]/10 px-2.5 py-1 text-[11px] font-bold text-[#0055CC]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      매일 업데이트
                    </span>
                    {latestIndustryDate && (
                      <span className="text-[11px] font-medium text-apple-ink-muted-60">
                        {formatNewsDate(latestIndustryDate)}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2.5 text-base font-bold text-apple-ink">
                    오늘의 업계 동향
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-apple-ink-muted-80">
                    건물종합관리·안전·사회적기업 분야 최신 외부 뉴스를 한눈에 확인하세요.
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {industryNews.slice(0, 3).map((news) => (
                      <li key={news.id}>
                        <a
                          href={news.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block rounded-apple-md border border-apple-divider-soft bg-white p-3 transition-colors hover:border-[#0055CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                        >
                          <p className="line-clamp-2 text-xs font-bold leading-snug text-apple-ink group-hover:text-[#0055CC]">
                            {news.title}
                          </p>
                          <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-apple-ink-muted-60">
                            <span className="truncate">{news.sourceLabel}</span>
                            <ExternalLink className="h-3 w-3 shrink-0 text-[#0055CC]" aria-hidden="true" />
                            <span className="sr-only"> (새 창 열림)</span>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => handleSwitchMainTab('industry', true)}
                    className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0055CC] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#003D99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                  >
                    <span>업계 동향 전체 보기 ({industryNews.length}건)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              {activeTab === 'industry' && (
                <div className="rounded-apple-lg border border-[#0A2540]/20 bg-apple-surface-pearl p-5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0A2540]/10 px-2.5 py-1 text-[11px] font-bold text-[#0A2540]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                    공식 안내
                  </div>
                  <h2 className="mt-2.5 text-base font-bold text-apple-ink">
                    케이두레 공식 사업 소식
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-apple-ink-muted-80">
                    케이두레의 안전보건관리계획, 통합 FM 운영, 우선구매 및 두레몰 공식 안내를 확인하세요.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSwitchMainTab('official', true)}
                    className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0055CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                  >
                    <span>공식 사업 소식 보기 ({items.length}건)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
              <div className="rounded-apple-lg border border-apple-divider-soft bg-apple-surface-pearl p-5">
                <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#0055CC]">
                  K-DOORE CORE SERVICES
                </p>
                <h2 className="mt-1 text-base font-bold text-apple-ink">
                  케이두레 핵심 사업분야 바로가기
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-apple-ink-muted-80">
                  건물종합관리 통합 도급부터 정부지원 우선구매·두레몰 납품까지 바로 확인하세요.
                </p>

                <ul className="mt-4 space-y-2.5">
                  {CORE_SERVICES_QUICK_LINKS.map((svc) => {
                    const IconComp = svc.icon;
                    return (
                      <li key={svc.title}>
                        <Link
                          href={svc.href}
                          className="group flex items-center justify-between gap-3 rounded-apple-md border border-apple-divider-soft bg-white px-3.5 py-3 text-xs transition-colors hover:border-[#0055CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0055CC]/10 text-[#0055CC] transition-colors group-hover:bg-[#0055CC] group-hover:text-white">
                              <IconComp className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-bold text-apple-ink group-hover:text-[#0055CC]">
                                {svc.title}
                              </p>
                              <p className="mt-0.5 truncate text-[11px] text-apple-ink-muted-60">
                                {svc.desc}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[#0055CC] transition-transform motion-safe:group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Consultation CTA Card */}
              <div className="rounded-apple-lg bg-gradient-to-br from-[#0A2540] to-[#1A365D] p-6 text-white shadow-sm">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#BFDBFE]">
                  <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>무료 현장 진단 · 채팅 상담 안내</span>
                </div>
                <h2 className="mt-3 text-lg font-bold leading-snug text-white">
                  시설 규모와 예산에 맞는 맞춤 관리 제안이 필요하신가요?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  상담 채팅 어시스턴트로 서비스·우선구매 혜택을 먼저 확인하고, 온라인
                  견적 문의까지 한 번에 이어가실 수 있습니다.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/inquiry#consult-chat"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0055CC] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003D99]"
                  >
                    <span>채팅 안내 · 상담 요청하기</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="tel:02-2668-0311"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    대표전화 02-2668-0311
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
