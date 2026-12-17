import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquareText, Phone } from "lucide-react";
import { getPayload } from "payload";
import config from "@payload-config";

interface Benefit1Item {
  item?: string | null;
}

interface Benefit2Card {
  label?: string | null;
  title?: string | null;
  desc?: string | null;
  isHighlight?: boolean | null;
}

interface GovSupportGlobalData {
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  benefit1Title?: string | null;
  benefit1Desc?: string | null;
  benefit1Items?: Benefit1Item[] | null;
  benefit2Title?: string | null;
  benefit2Desc?: string | null;
  benefit2Cards?: Benefit2Card[] | null;
  videoTitle?: string | null;
  videoDesc?: string | null;
  videoId?: string | null;
}

const DEFAULT_VIDEO_ID = "DKPkOXFlY10";

function normalizeVideoId(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "dQw4w9WgXcQ" || !/^[a-zA-Z0-9_-]{6,20}$/.test(trimmed)) {
    return DEFAULT_VIDEO_ID;
  }
  return trimmed;
}

export const metadata = {
  title: "정부지원기업안내 | K-Doore",
};

export const revalidate = 60;

export default async function GovSupportPage() {
  let cmsData: GovSupportGlobalData | null = null;
  const dbUrl = process.env.POSTGRES_URL;
  if (dbUrl && !dbUrl.includes("placeholder")) {
    try {
      const payload = await getPayload({ config });
      cmsData = (await payload.findGlobal({ slug: "govSupport" })) as GovSupportGlobalData;
    } catch (e) {
      console.warn("Payload DB connection failed", e);
    }
  }

  const defaultBenefit1Items = [
    "국가계약법 제4조 및 동법 시행령 제26조 제1항",
    "지방자치단체를 당사자로 하는 계약에 관한 법률 제9조",
    "공공기관의 운영에 관한 법률 등",
    "우선구매 관련 경영평가 가점 반영",
  ];

  const benefit1Items =
    cmsData?.benefit1Items && cmsData.benefit1Items.length > 0
      ? cmsData.benefit1Items.map((b) => b.item ?? "").filter(Boolean)
      : defaultBenefit1Items;

  const defaultBenefit2Cards: Benefit2Card[] = [
    {
      label: "고용부담금 감면",
      title: "최대 60% 감면 혜택",
      desc: "장애인표준사업장 연계고용 시 부담금의 최대 60%까지 감면 가능",
      isHighlight: true,
    },
    {
      label: "기업 이미지 제고",
      title: "ESG 경영 실천",
      desc: "취약계층 고용 창출 기여로 사회적 책임(CSR) 이행 및 기업 평판 향상",
      isHighlight: false,
    },
    {
      label: "안정적 서비스",
      title: "전문적인 관리",
      desc: "다년간의 노하우와 전문 인력을 통한 고품질 종합 관리 솔루션 제공",
      isHighlight: false,
    },
  ];

  const benefit2Cards =
    cmsData?.benefit2Cards && cmsData.benefit2Cards.length > 0
      ? cmsData.benefit2Cards
      : defaultBenefit2Cards;

  const videoId = normalizeVideoId(cmsData?.videoId);

  return (
    <main className="bg-apple-canvas-parchment text-apple-ink min-h-screen pt-16 pb-12">
      {/* Hero Section (High-contrast Deep Navy banner) */}
      <section className="relative bg-[#0A2540] text-white text-center py-24 md:py-28 overflow-hidden border-b border-[#1A365D]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/legacy/main_banner_2.jpg"
            alt="사회적기업 및 장애인표준사업장 안내 배너"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/90 via-[#0A2540]/85 to-[#0A2540]" />
        </div>
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <span className="section-badge-dark">SOCIAL ENTERPRISE &amp; ESG</span>
          <h1 className="text-apple-display-lg md:text-apple-hero-display font-bold mb-6 tracking-tight text-white">
            {cmsData?.heroTitle?.trim() || "사회적기업 및 장애인표준사업장"}
          </h1>
          <p className="text-apple-lead-airy text-slate-200 max-w-2xl mx-auto whitespace-pre-wrap">
            {cmsData?.heroSubtitle?.trim() ||
              "공공기관 우선구매 대상 기업이자,\n귀사의 장애인 의무고용부담금을 실질적으로 감면해 드리는 정부지원 파트너입니다."}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/inquiry"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-apple-primary hover:bg-apple-primary-focus px-7 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              부담금 감면·우선구매 상담
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/inquiry#consult-chat"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              채팅방에서 감면 조건 확인
            </Link>
          </div>
        </div>
      </section>

      {/* 우선구매 대상 안내 */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-center">
            <div className="md:w-1/2">
              <span className="section-badge">PUBLIC PROCUREMENT</span>
              <h2 className="text-apple-display-md font-bold mb-5 text-apple-ink">
                {cmsData?.benefit1Title?.trim() || "공공기관 우선구매 대상"}
              </h2>
              <p className="text-apple-body text-apple-ink-muted-80 mb-8 whitespace-pre-wrap">
                {cmsData?.benefit1Desc?.trim() ||
                  "케이두레는 사회적 기업으로 인증받아 국가 및 지방자치단체, 공기업, 준정부기관의 우선구매 대상 기업입니다. 취약계층에게 양질의 일자리를 제공하며 지역사회와 상생하는 사회적 목적을 추구합니다."}
              </p>

              <ul className="space-y-4">
                {benefit1Items.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-apple-primary mr-3 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-apple-body-strong text-apple-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-1/2 w-full">
              <div className="relative aspect-[4/3] rounded-apple-lg overflow-hidden border border-apple-hairline shadow-lg bg-gray-100">
                <Image
                  src="/images/about/1626227909.jpg"
                  alt="케이두레 사회적기업 및 장애인표준사업장 현장"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 장애인표준사업장 혜택 */}
      <section className="py-20 md:py-24 bg-apple-surface-tile-1 text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="section-badge-dark">LINKED EMPLOYMENT</span>
            <h2 className="text-apple-display-md font-bold mb-5 text-white">
              {cmsData?.benefit2Title?.trim() || "장애인표준사업장 연계고용 혜택"}
            </h2>
            <p className="text-apple-lead-airy text-slate-200 whitespace-pre-wrap">
              {cmsData?.benefit2Desc?.trim() ||
                "장애인 의무고용률을 달성하지 못한 기업이 장애인표준사업장인 케이두레와 도급 계약을 맺거나 물품을 구매할 경우, 납부해야 할 부담금을 대폭 감면받을 수 있습니다."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefit2Cards.map((card, idx) => (
              <div
                key={idx}
                className={`p-8 sm:p-10 rounded-apple-lg border ${
                  card.isHighlight
                    ? "bg-apple-primary border-apple-primary text-white shadow-xl md:-translate-y-3"
                    : "bg-apple-surface-tile-2 border-apple-surface-tile-3 text-white"
                }`}
              >
                <div
                  className={`text-sm font-semibold mb-4 tracking-wider ${
                    card.isHighlight ? "text-blue-100" : "text-apple-primary-on-dark"
                  }`}
                >
                  {card.label}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{card.title}</h3>
                <p className={card.isHighlight ? "text-white/95" : "text-slate-200"}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 영상 영역 */}
      <section className="py-20 bg-white border-b border-apple-hairline">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <span className="section-badge">PROMOTION VIDEO</span>
          <h2 className="text-apple-display-md font-bold mb-4 text-apple-ink">
            {cmsData?.videoTitle?.trim() || "홍보 영상"}
          </h2>
          <p className="text-apple-body text-apple-ink-muted-80 mb-10">
            {cmsData?.videoDesc?.trim() || "케이두레의 비전과 가치를 영상으로 만나보세요."}
          </p>
          <div className="relative aspect-video w-full max-w-4xl mx-auto rounded-apple-lg overflow-hidden shadow-2xl bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title="케이두레 정부지원기업 홍보 영상"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full border-0"
            />
          </div>
        </div>
      </section>

      {/* 하단 상담 CTA */}
      <section className="py-20 bg-apple-canvas-parchment">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="rounded-2xl bg-[#0A2540] text-white p-8 sm:p-12 text-center shadow-xl">
            <span className="section-badge-dark">GOV SUPPORT CONSULTING</span>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              장애인표준사업장 부담금 감면 &amp; 우선구매 상담 요청
            </h2>
            <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto mb-8">
              기업별 고용부담금 감면 가능 금액 산정부터 수의계약·우선구매 증빙 서류 안내까지 전담 컨설턴트가
              신속하게 지원해 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                href="/inquiry"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-apple-primary hover:bg-apple-primary-focus px-7 py-3 text-[15px] font-semibold text-white transition-colors"
              >
                장애인표준사업장 부담금 감면 &amp; 우선구매 상담 요청
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:02-2668-0311"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 px-6 py-3 text-[15px] font-semibold text-white transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                02-2668-0311
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
