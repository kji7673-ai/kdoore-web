import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ChevronRight,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react';
import { RichTextRenderer } from '@/components/RichTextRenderer';
import {
  formatNewsDate,
  type NewsCategory,
  type NewsItem,
} from '@/lib/kdoore-news-shared';

export interface NewsDetailViewProps {
  item: NewsItem;
  relatedItems?: NewsItem[];
}

const CATEGORY_BADGE_STYLES: Record<NewsCategory, string> = {
  사업소식: 'border-[#0055CC]/20 bg-[#0055CC]/10 text-[#0055CC]',
  '안전·품질': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  '정부지원·ESG': 'border-amber-200 bg-amber-50 text-amber-900',
  '수주·인증': 'border-[#0A2540]/20 bg-[#0A2540]/10 text-[#0A2540]',
};

export default function NewsDetailView({
  item,
  relatedItems = [],
}: NewsDetailViewProps) {
  const displayRelated = relatedItems
    .filter((rel) => rel.id !== item.id && rel.slug !== item.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-apple-canvas-parchment pt-24 pb-20">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 md:px-8">
        {/* Breadcrumb & Top Navigation Bar */}
        <nav
          aria-label="현재 위치"
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-apple-md border border-apple-divider-soft bg-white px-4 py-2 text-xs sm:px-5"
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-apple-ink-muted-80">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center font-medium transition-colors hover:text-[#0055CC]"
              >
                홈
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-apple-ink-muted-60" />
            </li>
            <li>
              <Link
                href="/news"
                className="inline-flex min-h-[44px] items-center font-medium transition-colors hover:text-[#0055CC]"
              >
                사업 소식
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-apple-ink-muted-60" />
            </li>
            <li>
              <Link
                href={`/news?category=${encodeURIComponent(item.category)}`}
                className="inline-flex min-h-[44px] items-center font-semibold text-[#0055CC] hover:underline"
              >
                {item.category}
              </Link>
            </li>
          </ol>

          <Link
            href="/news"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#0A2540] transition-colors hover:text-[#0055CC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>목록으로</span>
          </Link>
        </nav>

        {/* Main Article Card */}
        <article className="min-w-0 rounded-apple-lg border border-apple-divider-soft bg-white p-6 shadow-[0_8px_24px_rgba(10,37,64,0.04)] sm:p-10">
          {/* Header */}
          <header className="border-b border-apple-divider-soft pb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 font-semibold ${CATEGORY_BADGE_STYLES[item.category]}`}
              >
                {item.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-apple-divider-soft bg-apple-surface-pearl px-3 py-1 font-medium text-apple-ink-muted-80">
                <Calendar className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-apple-divider-soft bg-apple-surface-pearl px-3 py-1 font-medium text-apple-ink-muted-80">
                <Building2 className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                <span>{item.sourceLabel}</span>
              </span>
            </div>

            <h1 className="mt-4 break-words text-apple-display-md md:text-apple-display-lg font-bold leading-tight tracking-tight text-apple-ink">
              {item.title}
            </h1>

            {item.keywords.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.keywords.map((kw) => (
                  <Link
                    key={kw}
                    href={`/news?q=${encodeURIComponent(kw)}`}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-apple-divider-soft bg-apple-surface-pearl px-3.5 py-2 text-xs font-medium text-apple-ink-muted-80 transition-colors hover:border-[#0055CC] hover:text-[#0055CC]"
                  >
                    #{kw}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {/* Summary Callout */}
          <div className="mt-7 space-y-6">
            <div className="rounded-apple-md border border-[#0055CC]/15 bg-[#F0F4F8] p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#0055CC]">
                SUMMARY
              </p>
              <p className="mt-2 break-words text-[15px] leading-[1.85] text-apple-ink sm:text-base">
                {item.summary}
              </p>
            </div>

            {/* Key Highlights Checklist */}
            {item.highlights.length > 0 && (
              <div className="rounded-apple-md border border-apple-divider-soft bg-apple-surface-pearl p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-apple-ink">
                  <ShieldCheck className="h-5 w-5 text-[#0055CC]" aria-hidden="true" />
                  <span>핵심 운영 포인트</span>
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-apple-ink-muted-80">
                  {item.highlights.map((point, idx) => (
                    <li key={`${idx}-${point}`} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0A2540] text-white"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="min-w-0 break-words">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Practical Impact Note */}
            {item.impactNote && (
              <div className="rounded-apple-md border border-[#0A2540]/15 bg-[#0A2540]/[0.03] p-5 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#0A2540]">
                  CLIENT &amp; SITE IMPACT
                </p>
                <h2 className="mt-1 text-base font-bold text-apple-ink">
                  고객사·현장 적용 포인트
                </h2>
                <p className="mt-2 break-words text-sm leading-[1.8] text-apple-ink-muted-80">
                  {item.impactNote}
                </p>
              </div>
            )}

            {/* Payload Rich Content when present */}
            {Boolean(item.richContent) && (
              <div className="border-t border-apple-divider-soft pt-6">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[2px] text-[#0055CC]">
                  DETAIL CONTENT
                </p>
                <div className="prose max-w-none text-apple-body text-apple-ink leading-relaxed">
                  <RichTextRenderer content={item.richContent} />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Actions */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-apple-divider-soft pt-6">
            <Link
              href="/news"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-apple-hairline bg-white px-5 py-2.5 text-sm font-semibold text-apple-ink-muted-80 transition-colors hover:border-[#0A2540] hover:text-[#0A2540]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>목록으로</span>
            </Link>

            <Link
              href="/inquiry"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0055CC] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003D99]"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              <span>이 분야 맞춤 상담 요청하기</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Related K-Doore News */}
        {displayRelated.length > 0 && (
          <section className="mt-12" aria-label="관련 케이두레 사업 소식">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-apple-ink">
                함께 보면 좋은 케이두레 소식
              </h2>
              <Link
                href="/news"
                className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#0055CC] hover:underline"
              >
                <span>전체 보기</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {displayRelated.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/news/${encodeURIComponent(rel.slug || rel.id)}`}
                  className="group flex flex-col justify-between rounded-apple-lg border border-apple-divider-soft bg-white p-5 transition-all motion-safe:hover:-translate-y-0.5 hover:border-[#0055CC] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold ${CATEGORY_BADGE_STYLES[rel.category]}`}
                      >
                        {rel.category}
                      </span>
                      <time
                        dateTime={rel.date}
                        className="text-apple-ink-muted-60"
                      >
                        {formatNewsDate(rel.date)}
                      </time>
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-[15px] font-bold leading-snug text-apple-ink group-hover:text-[#0055CC]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-apple-ink-muted-80">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-apple-divider-soft pt-3 text-xs font-semibold text-[#0055CC]">
                    <span className="truncate text-apple-ink-muted-60 font-normal">
                      {rel.sourceLabel}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1">
                      <span>자세히</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
