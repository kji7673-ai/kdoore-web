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

function hasCancelledCertClaim(text: string | null | undefined): boolean {
  return /장애인|표준사업장|부담금|연계고용|60%/.test(text ?? "");
}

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
      label: "공공기관 우선구매",
      title: "수의계약 및 가점 반영",
      desc: "국가·지자체·공공기관 사회적기업 우선구매 실적 인정 및 ESG 지표 반영",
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

  const hasStaleBenefit2Cards =
    cmsData?.benefit2Cards?.some(
      (c) =>
        hasCancelledCertClaim(c.label) ||
        hasCancelledCertClaim(c.title) ||
        hasCancelledCertClaim(c.desc)
    ) ?? false;

  const benefit2Cards =
    cmsData?.benefit2Cards && cmsData.benefit2Cards.length > 0 && !hasStaleBenefit2Cards
      ? cmsData.benefit2Cards
      : defaultBenefit2Cards;

  const rawHeroTitle = cmsData?.heroTitle?.trim();
  const heroTitle =
    rawHeroTitle && !hasCancelledCertClaim(rawHeroTitle)
      ? rawHeroTitle
      : "사회적기업 및 ESG 지원";

  const rawHeroSubtitle = cmsData?.heroSubtitle?.trim();
  const heroSubtitle =
    rawHeroSubtitle && !hasCancelledCertClaim(rawHeroSubtitle)
      ? rawHeroSubtitle
      : "공공기관 우선구매 대상 인증 사회적기업이자,\n귀사의 ESG 경영과 사회적 가치 실현을 함께하는 든든한 파트너입니다.";

  const rawBenefit2Title = cmsData?.benefit2Title?.trim();
  const benefit2Title =
    rawBenefit2Title && !hasCancelledCertClaim(rawBenefit2Title)
      ? rawBenefit2Title
      : "사회적기업 ESG 연계 혜택";

  const rawBenefit2Desc = cmsData?.benefit2Desc?.trim();
  const benefit2Desc =
    rawBenefit2Desc && !hasCancelledCertClaim(rawBenefit2Desc)
      ? rawBenefit2Desc
      : "인증 사회적기업인 케이두레와 도급 계약을 맺거나 물품을 구매할 경우, 공공기관 우선구매 실적 인정 및 ESG 경영평가 사회적 가치 실현에 기여할 수 있습니다.";

  const videoId = normalizeVideoId(cmsData?.videoId);

  return (
    <div className="bg-apple-canvas-parchment text-apple-ink min-h-screen">
      {/* Hero Section (High-contrast Deep Navy banner) */}
      <section className="relative bg-[#0A2540] text-white text-center pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden border-b border-[#1A365D]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/legacy/main_banner_2.jpg"
            alt="사회적기업 및 ESG 지원 안내 배너"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/90 via-[#0A2540]/85 to-[#0A2540]" />
        </div>
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <span className="section-badge-dark">SOCIAL ENTERPRISE &amp; ESG</span>
          <h1 className="text-apple-display-lg md:text-apple-hero-display font-bold mb-6 tracking-tight text-white">
            {heroTitle}
          </h1>
          <p className="text-apple-lead-airy text-slate-200 max-w-2xl mx-auto whitespace-pre-wrap">
            {heroSubtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/inquiry"
              className="btn-pill-primary focus-visible:outline-[#63B3ED]"
            >
              우선구매·ESG 지원 상담
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/inquiry#consult-chat"
              className="btn-pill-outline-dark focus-visible:outline-[#63B3ED]"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              채팅방에서 우선구매 안내 확인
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
                  alt="케이두레 사회적기업 및 ESG 지원 현장"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 사회적기업 ESG 연계 혜택 */}
      <section className="py-20 md:py-24 bg-apple-surface-tile-1 text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="section-badge-dark">ESG &amp; SOCIAL VALUE</span>
            <h2 className="text-apple-display-md font-bold mb-5 text-white">
              {benefit2Title}
            </h2>
            <p className="text-apple-lead-airy text-slate-200 whitespace-pre-wrap">
              {benefit2Desc}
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
              loading="lazy"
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
              사회적기업 우선구매 &amp; ESG 상담 요청
            </h2>
            <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto mb-8">
              공공기관 우선구매 실적 산정부터 수의계약·사회적기업 증빙 서류 안내까지 전담 컨설턴트가
              신속하게 지원해 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                href="/inquiry"
                className="btn-pill-primary focus-visible:outline-[#63B3ED]"
              >
                사회적기업 우선구매 &amp; ESG 상담 요청
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:02-2668-0311"
                className="btn-pill-outline-dark focus-visible:outline-[#63B3ED]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                02-2668-0311
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
