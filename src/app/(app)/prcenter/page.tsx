import Link from "next/link";
import { Megaphone, CalendarDays, ArrowRight, MessageSquareText, Newspaper } from "lucide-react";
import { getPayload } from "payload";
import config from "@payload-config";

interface PRCenterGlobalData {
  heroTitle?: string | null;
  heroSubtitle?: string | null;
}

interface PayloadFeedDoc {
  id: string | number;
  title?: string | null;
  date?: string | null;
  createdAt?: string | null;
}

interface FeedItem {
  id: string;
  title: string;
  date: string;
  isoDate: string;
  type: "뉴스" | "채용";
}

function formatKoreanDotDate(rawDate: string | null | undefined): { display: string; iso: string } {
  const parsed = rawDate ? new Date(rawDate) : new Date("2026-01-15");
  if (Number.isNaN(parsed.getTime())) {
    return { display: "2026.01.15", iso: "2026-01-15" };
  }
  const iso = parsed.toISOString().slice(0, 10);
  const display = iso.replace(/-/g, ".");
  return { display, iso };
}

export const revalidate = 60;

export default async function PRCenterFeedPage() {
  let cmsData: PRCenterGlobalData | null = null;
  let allNewsItems: FeedItem[] = [];

  const dbUrl = process.env.POSTGRES_URL;
  if (dbUrl && !dbUrl.includes("placeholder")) {
    try {
      const payload = await getPayload({ config });
      cmsData = (await payload.findGlobal({ slug: "prcenter" })) as PRCenterGlobalData;

      const [newsRes, recruitmentRes] = await Promise.all([
        payload.find({
          collection: "news",
          limit: 10,
          sort: "-date",
        }),
        payload.find({
          collection: "recruitment",
          limit: 10,
          sort: "-date",
        }),
      ]);

      const newsList: FeedItem[] = (newsRes.docs as PayloadFeedDoc[]).map((doc) => {
        const formatted = formatKoreanDotDate(doc.date ?? doc.createdAt);
        return {
          id: String(doc.id),
          title: doc.title?.trim() || "케이두레 사업 소식",
          date: formatted.display,
          isoDate: formatted.iso,
          type: "뉴스",
        };
      });

      const recruitmentList: FeedItem[] = (recruitmentRes.docs as PayloadFeedDoc[]).map((doc) => {
        const formatted = formatKoreanDotDate(doc.date ?? doc.createdAt);
        return {
          id: String(doc.id),
          title: doc.title?.trim() || "케이두레 인재 채용 안내",
          date: formatted.display,
          isoDate: formatted.iso,
          type: "채용",
        };
      });

      allNewsItems = [...newsList, ...recruitmentList].sort((a, b) =>
        a.isoDate < b.isoDate ? 1 : a.isoDate > b.isoDate ? -1 : 0
      );
    } catch (e) {
      console.warn("Payload DB connection failed", e);
    }
  }

  const defaultNewsItems: FeedItem[] = [
    {
      id: "1",
      title: "2026년 건물종합관리 현장 안전보건관리계획 및 TBM 운영 고도화 안내",
      date: "2026.03.10",
      isoDate: "2026-03-10",
      type: "뉴스",
    },
    {
      id: "2",
      title: "공공·교육·바이오 시설 맞춤형 통합 FM(시설유지관리) 및 예방점검 체계 안내",
      date: "2026.03.04",
      isoDate: "2026-03-04",
      type: "뉴스",
    },
    {
      id: "3",
      title: "장애인표준사업장 연계고용 및 사회적기업 공공기관 우선구매 혜택 안내",
      date: "2026.02.24",
      isoDate: "2026-02-24",
      type: "뉴스",
    },
    {
      id: "recruit-2026",
      title: "케이두레 시설관리(FM)·보안·환경미화 현장 전문 인력 수시 채용",
      date: "2026.02.10",
      isoDate: "2026-02-10",
      type: "채용",
    },
  ];

  const newsItems = allNewsItems.length > 0 ? allNewsItems : defaultNewsItems;

  return (
    <main className="min-h-screen bg-apple-canvas-parchment pt-16 pb-12">
      {/* Hero Banner */}
      <div className="bg-[#0A2540] text-white py-24 md:py-28 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
          <span className="section-badge-dark">PR CENTER</span>
          <h1 className="text-apple-display-lg md:text-apple-hero-display font-bold mb-5">
            {cmsData?.heroTitle?.trim() || "홍보센터"}
          </h1>
          <p className="text-apple-lead-airy text-slate-200 max-w-2xl mx-auto whitespace-pre-wrap mb-8">
            {cmsData?.heroSubtitle?.trim() || "케이두레의 새로운 소식과 현장 채용 정보를 알려드립니다."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/news"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-apple-primary hover:bg-apple-primary-focus px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Newspaper className="w-4 h-4" aria-hidden="true" />
              사업 소식 전체 보기
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pr-center"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              현장 스케치 갤러리
            </Link>
          </div>
        </div>
      </div>

      {/* Feed Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-100 text-apple-primary flex items-center justify-center shrink-0">
                <Megaphone className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-apple-ink">새로운 소식 &amp; 채용 안내</h2>
                <p className="text-sm text-apple-ink-muted-80">총 {newsItems.length}건의 소식이 있습니다.</p>
              </div>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-apple-primary hover:text-apple-primary-focus"
            >
              사업소식 상세 검색 <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4">
            {newsItems.map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                className="group bg-white p-6 rounded-2xl border border-apple-hairline shadow-sm hover:shadow-md hover:border-apple-primary/40 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className={`px-3 py-1 text-xs font-bold rounded-full mt-0.5 shrink-0 ${
                        item.type === "채용"
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                          : "bg-blue-100 text-[#0055CC] border border-blue-200"
                      }`}
                    >
                      {item.type}
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-apple-ink group-hover:text-apple-primary transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center text-apple-ink-muted-48 mt-2 text-sm">
                        <CalendarDays className="w-4 h-4 mr-1.5" aria-hidden="true" />
                        <time dateTime={item.isoDate}>{item.date}</time>
                      </div>
                    </div>
                  </div>
                  {item.type === "뉴스" ? (
                    <Link
                      href={`/news/${encodeURIComponent(item.id)}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-apple-primary hover:text-apple-primary-focus whitespace-nowrap self-start md:self-center shrink-0"
                    >
                      자세히 보기 <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link
                      href="/inquiry"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap self-start md:self-center shrink-0"
                    >
                      채용 문의하기 <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Consultation CTA */}
          <div className="mt-14 rounded-2xl bg-[#0A2540] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-1.5">채용 및 건물종합관리 상담이 필요하신가요?</h3>
              <p className="text-sm text-slate-300">
                온라인 상담 접수 및 채팅방 빠른 안내를 통해 신속하게 답변드립니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/inquiry#consult-chat"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 px-5 py-2 text-sm font-semibold text-white transition-colors"
              >
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                채팅 안내
              </Link>
              <Link
                href="/inquiry"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-apple-primary hover:bg-apple-primary-focus px-6 py-2 text-sm font-semibold text-white transition-colors"
              >
                상담 문의하기
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
