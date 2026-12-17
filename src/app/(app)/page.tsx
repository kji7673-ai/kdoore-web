import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Building,
  Sparkles,
  Phone,
  BarChart,
  Trophy,
  CheckCircle,
  Star,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import KPIDashboard from "@/components/KPIDashboard";
import PromotionalFeatures from "@/components/PromotionalFeatures";
import RealWorldShowcase from "@/components/RealWorldShowcase";
import DiagramBrandIdentity from "@/components/DiagramBrandIdentity";
import CompanyTimeline from "@/components/CompanyTimeline";
import SafetyFeedbackLoop from "@/components/SafetyFeedbackLoop";
import HomeBusinessNewsSection from "@/components/HomeBusinessNewsSection";
import CounterItem from "@/components/CounterItem";
import HeroCounterItem from "@/components/HeroCounterItem";
import ScrollToTop from "@/components/ScrollToTop";
import FadeUp from "@/components/FadeUp";
import VideoPlayer from "@/components/VideoPlayer";
import HeroParallaxBackground from "@/components/HeroParallaxBackground";
import Magnetic from "@/components/Magnetic";
import TiltWrapper from "@/components/TiltWrapper";
import { getKdooreNewsList } from "@/lib/kdoore-news";
import { getPayload } from "payload";
import config from "@payload-config";

interface MediaUpload {
  url?: string | null;
}

interface HighlightItem {
  value?: number | null;
  suffix?: string | null;
  title?: string | null;
  description?: string | null;
}

interface HeroAwardItem {
  text?: string | null;
  icon?: string | null;
}

interface CoreValueItem {
  icon?: string | null;
  title?: string | null;
  description?: string | null;
}

interface PartnerItem {
  id?: string | number | null;
  name?: string | null;
  logo?: string | MediaUpload | null;
}

interface HomeServiceItem {
  icon?: string | null;
  title?: string | null;
  description?: string | null;
  link?: string | null;
}

interface ProcessStepItem {
  stepNumber?: string | null;
  title?: string | null;
  description?: string | null;
}

interface HomepageGlobalData {
  heroBadge?: string | null;
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  heroBgImage?: string | MediaUpload | null;
  highlights?: HighlightItem[] | null;
  heroAwards?: HeroAwardItem[] | null;
  coreValuesTitle?: string | null;
  coreValuesSubtitle?: string | null;
  coreValues?: CoreValueItem[] | null;
  partnersTitle?: string | null;
  partnersSubtitle?: string | null;
  partners?: PartnerItem[] | null;
  servicesTitle?: string | null;
  servicesSubtitle?: string | null;
  services?: HomeServiceItem[] | null;
  prTitle?: string | null;
  prDescription?: string | null;
  prVideoId?: string | null;
  processTitle?: string | null;
  processSubtitle?: string | null;
  processSteps?: ProcessStepItem[] | null;
  ctaTitle?: string | null;
  ctaSubtitle?: string | null;
  ctaPhone?: string | null;
}

const IconMap: Record<string, LucideIcon> = {
  Safety: Shield,
  Coexistence: Building,
  Innovation: Sparkles,
  Security: Shield,
  Maintenance: Building,
  Cleaning: Sparkles,
  Trophy: Trophy,
  CheckCircle: CheckCircle,
  Star: Star,
};

const DEFAULT_VIDEO_ID = "DKPkOXFlY10";
const DEFAULT_PHONE = "02-2668-0311";

function normalizeVideoId(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "dQw4w9WgXcQ" || !/^[a-zA-Z0-9_-]{6,20}$/.test(trimmed)) {
    return DEFAULT_VIDEO_ID;
  }
  return trimmed;
}

function normalizePhone(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "1588-0000" || trimmed === "1544-7673") {
    return DEFAULT_PHONE;
  }
  return trimmed;
}

function normalizeMediaUrl(media: string | MediaUpload | null | undefined, fallback: string): string {
  if (!media) return fallback;
  if (typeof media === "string") {
    return media.trim() || fallback;
  }
  return media.url?.trim() || fallback;
}

function normalizeWorkforceText(text: string): string {
  return text.replace(/300(\+?명|\s*명\s*이상)/g, "720+명");
}

function normalizeCtaLink(raw: string | null | undefined, fallback = "/services"): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "/about#contact") {
    return "/inquiry";
  }
  return trimmed || fallback;
}

export const revalidate = 60;

export default async function Home() {
  let cmsData: HomepageGlobalData | null = null;
  const dbUrl = process.env.POSTGRES_URL;
  if (dbUrl && !dbUrl.includes("placeholder")) {
    try {
      const payload = await getPayload({ config });
      cmsData = (await payload.findGlobal({ slug: "homepage" })) as HomepageGlobalData;
    } catch (e) {
      console.warn("Payload DB connection failed, using fallbacks.", e);
    }
  }

  const newsItems = await getKdooreNewsList();

  // --- Normalized Fallbacks for CMS Data ---
  const rawHeroBadge = cmsData?.heroBadge?.trim() || "전국 720+명 전문 인력 · 12년 업력";
  const heroBadge = normalizeWorkforceText(rawHeroBadge);
  const heroTitleLines = (cmsData?.heroTitle?.trim() || "숫자로 증명하는 완벽한 시설관리").split(/\n|<br\s*\/?>/i);
  const heroSubtitle =
    cmsData?.heroSubtitle?.trim() ||
    "12년간 축적된 노하우와 100% 고객 만족 시스템으로\n장애인고용부담금 최대 60% 감면 혜택과 프리미엄 관리 솔루션을 제공합니다.";
  const heroBgImage = normalizeMediaUrl(cmsData?.heroBgImage, "/images/legacy/main_banner_1.jpg");

  const defaultHighlights: Array<{ value: number; suffix: string; title: string; description: string }> = [
    { value: Math.max(12, new Date().getFullYear() - 2014), suffix: "+", title: "업력", description: "축적된 전문 관리 노하우" },
    { value: 60, suffix: "%", title: "감면 혜택", description: "장애인고용부담금 최대 감면율" },
    { value: 720, suffix: "+명", title: "전국 전문 임직원", description: "전국 317개 현장에서 활약하는 케이두레인" },
    { value: 100, suffix: "%", title: "고객 만족", description: "신뢰 기반의 책임 운영제" },
  ];

  const rawHighlights =
    cmsData?.highlights && cmsData.highlights.length > 0
      ? cmsData.highlights.map((h) => {
          const title = h.title?.trim() || "핵심 지표";
          const isWorkforce = title.includes("인력") || title.includes("임직원");
          const value = isWorkforce && (h.value === 300 || !h.value) ? 720 : (h.value ?? 0);
          return {
            value,
            suffix: h.suffix?.trim() || "",
            title: isWorkforce ? "전국 전문 임직원" : title,
            description: normalizeWorkforceText(h.description?.trim() || ""),
          };
        })
      : defaultHighlights;

  const defaultHeroAwards = [
    { text: "대통령 표창 우수기업", icon: "Trophy" },
    { text: "삼성바이오로직스 협력사 평가 우수", icon: "Star" },
  ];
  const heroAwards =
    cmsData?.heroAwards && cmsData.heroAwards.length > 0
      ? cmsData.heroAwards.map((a) => ({
          text: a.text?.trim() || "인증 우수기업",
          icon: a.icon?.trim() || "Trophy",
        }))
      : defaultHeroAwards;

  const coreValuesTitle = cmsData?.coreValuesTitle?.trim() || "케이두레의 3대 핵심 가치";
  const coreValuesSubtitle =
    cmsData?.coreValuesSubtitle?.trim() || "안전, 상생, 전문성을 바탕으로 더 나은 사회적 가치를 실현합니다.";
  const defaultCoreValues = [
    {
      icon: "Safety",
      title: "안전 (Safety)",
      description: "사고 제로(0)를 향한 집념. 철저한 예방 시스템과 빈틈없는 현장 통제로 가장 완벽한 안전을 약속합니다.",
    },
    {
      icon: "Coexistence",
      title: "상생 (Coexistence)",
      description: "장애인 표준사업장으로서의 확고한 책임감. 차별 없는 일자리 창출로 동반 성장의 길을 증명합니다.",
    },
    {
      icon: "Innovation",
      title: "전문성 (Expertise)",
      description: "10년 이상의 축적된 노하우와 전국 720+명 전문 임직원의 맨파워. 공간의 품격을 결정짓는 프리미엄 스탠다드를 제시합니다.",
    },
  ];
  const coreValues =
    cmsData?.coreValues && cmsData.coreValues.length === 3
      ? cmsData.coreValues.map((cv) => ({
          icon: cv.icon?.trim() || "Safety",
          title: cv.title?.trim() || "핵심 가치",
          description: normalizeWorkforceText(cv.description?.trim() || ""),
        }))
      : defaultCoreValues;

  const partnersTitle = cmsData?.partnersTitle?.trim() || "검증된 실적이 신뢰를 만듭니다";
  const partnersSubtitle =
    cmsData?.partnersSubtitle?.trim() ||
    "주요 공공기관 및 대기업과의 장기 파트너십이 케이두레의 안정적인 운영 능력을 증명합니다.";
  const defaultPartners: Array<{ id: string; name: string; logoUrl: string }> = [
    { id: "1625722183", name: "서울특별시교육청", logoUrl: "/images/legacy/gallery_1625722183.jpg" },
    { id: "1625722188", name: "사회적경제지원센터", logoUrl: "/images/legacy/gallery_1625722188.jpg" },
    { id: "1625722194", name: "한국공항공사", logoUrl: "/images/legacy/gallery_1625722194.jpg" },
    { id: "1625722199", name: "해양환경공단", logoUrl: "/images/legacy/gallery_1625722199.jpg" },
    { id: "1625722208", name: "한국사회복지협의회", logoUrl: "/images/legacy/gallery_1625722208.jpg" },
    { id: "1625722213", name: "한국사회적기업진흥원", logoUrl: "/images/legacy/gallery_1625722213.jpg" },
    { id: "1625722219", name: "한국장애인고용공단", logoUrl: "/images/legacy/gallery_1625722219.jpg" },
    { id: "1625722227", name: "삼성바이오로직스", logoUrl: "/images/legacy/gallery_1625722227.jpg" },
  ];
  const partners =
    cmsData?.partners && cmsData.partners.length > 0
      ? cmsData.partners.map((partner, idx) => {
          const fallbackLogo = defaultPartners[idx % defaultPartners.length].logoUrl;
          const resolvedId = partner.id ? String(partner.id) : defaultPartners[idx % defaultPartners.length].id;
          const logoFromId =
            defaultPartners.find((d) => d.id === resolvedId)?.logoUrl ?? fallbackLogo;
          return {
            name: partner.name?.trim() || defaultPartners[idx % defaultPartners.length].name,
            logoUrl: normalizeMediaUrl(partner.logo, logoFromId),
          };
        })
      : defaultPartners;

  const servicesTitle = cmsData?.servicesTitle?.trim() || "종합 관리 솔루션";
  const servicesSubtitle =
    cmsData?.servicesSubtitle?.trim() ||
    "분산된 관리 업무를 하나로 통합하여\n비용은 절감하고 관리 품질은 높입니다.";
  const defaultServices = [
    {
      icon: "Security",
      title: "경비 및 보안",
      description: "철저한 출입 통제와 24시간 방범 운영으로 시설의 보안 리스크를 원천 차단합니다.",
      link: "/services",
    },
    {
      icon: "Maintenance",
      title: "건축물 유지관리",
      description: "전문가의 예방 점검과 신속 대응으로 운영 중단 위험을 낮추고 자산 가치를 보존합니다.",
      link: "/services",
    },
    {
      icon: "Cleaning",
      title: "위생 및 환경 미화",
      description: "공간 특성에 맞춘 프리미엄 미화와 철저한 방역 솔루션으로 쾌적함을 극대화합니다.",
      link: "/services",
    },
  ];
  const services =
    cmsData?.services && cmsData.services.length > 0
      ? cmsData.services.map((svc) => ({
          icon: svc.icon?.trim() || "Security",
          title: svc.title?.trim() || "종합 관리",
          description: svc.description?.trim() || "",
          link: normalizeCtaLink(svc.link, "/services"),
        }))
      : defaultServices;

  const prTitle = cmsData?.prTitle?.trim() || "케이두레의 기업가치를 영상으로 만나보세요";
  const prDescription =
    cmsData?.prDescription?.trim() ||
    "사람과 공간을 잇는 종합 시설관리 전문기업 케이두레의 철학과 비전, 그리고 생생한 현장의 이야기를 소개합니다.";
  const prVideoId = normalizeVideoId(cmsData?.prVideoId);

  const processTitle = cmsData?.processTitle?.trim() || "체계적인 업무 프로세스";
  const processSubtitle =
    cmsData?.processSubtitle?.trim() ||
    "상담부터 사후 관리까지, 고객의 불편을 최소화하는 원스톱 솔루션을 제공합니다.";
  const defaultProcess = [
    { stepNumber: "01", title: "전문가 상담", description: "요구사항과 시설 특성을 파악합니다" },
    { stepNumber: "02", title: "현장 정밀 진단", description: "리스크와 운영 범위를 점검합니다" },
    { stepNumber: "03", title: "운영 계획 수립", description: "인력, 장비, 예산을 최적화합니다" },
    { stepNumber: "04", title: "실행 및 관리", description: "매뉴얼 기반으로 현장을 운영합니다" },
    { stepNumber: "05", title: "정기 품질 보고", description: "성과와 개선 사항을 공유합니다" },
  ];
  const processSteps =
    cmsData?.processSteps && cmsData.processSteps.length > 0
      ? cmsData.processSteps.map((step, idx) => ({
          stepNumber: step.stepNumber?.trim() || `0${idx + 1}`,
          title: step.title?.trim() || "",
          description: step.description?.trim() || "",
        }))
      : defaultProcess;

  const ctaTitle = cmsData?.ctaTitle?.trim() || "검증된 시설관리 파트너가 필요하신가요?";
  const ctaSubtitle =
    cmsData?.ctaSubtitle?.trim() || "귀사의 시설 규모와 운영 목적에 맞는 맞춤형 관리 체계를 제안드립니다.";
  const ctaPhone = normalizePhone(cmsData?.ctaPhone);

  return (
    <main className="min-h-screen bg-apple-canvas-parchment font-apple-text text-apple-ink overflow-x-clip selection:bg-apple-primary selection:text-white">
      <ScrollToTop />

      {/* ─── 1. HERO SECTION (Deep Navy + Parallax) ─── */}
      <section className="relative z-10 w-full min-h-[640px] lg:min-h-[720px] flex flex-col justify-center items-center bg-[#0A2540] pt-28 md:pt-36 pb-14 md:pb-20">
        <HeroParallaxBackground bgImage={heroBgImage} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/88 via-[#0A2540]/82 to-[#0A2540]/95 pointer-events-none" />

        <div className="relative z-10 text-center container mx-auto px-6">
          <FadeUp delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-7 shadow-lg shadow-black/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-apple-primary-on-dark opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-apple-primary-on-dark"></span>
              </span>
              {heroBadge}
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h1 className="text-apple-display-lg md:text-[50px] text-white mb-6 drop-shadow-lg tracking-tight max-w-4xl mx-auto">
              {heroTitleLines.map((line, idx) => (
                <span key={idx}>
                  {line}
                  {idx < heroTitleLines.length - 1 && <br />}
                </span>
              ))}
            </h1>
          </FadeUp>

          <FadeUp delay={0.35}>
            <p className="text-apple-lead text-white/90 mb-8 max-w-2xl mx-auto font-light drop-shadow-md whitespace-pre-line">
              {heroSubtitle}
            </p>
          </FadeUp>

          {/* Core Badges on Hero */}
          <FadeUp delay={0.45}>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {heroAwards.map((award, idx) => {
                const IconComponent = IconMap[award.icon] || Trophy;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-md border border-amber-400/40 px-5 py-2.5 rounded-full text-white text-[14px] md:text-[16px] font-bold shadow-lg shadow-amber-500/20"
                  >
                    <IconComponent className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>{award.text}</span>
                  </div>
                );
              })}
            </div>
          </FadeUp>

          <FadeUp delay={0.55}>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Magnetic>
                <Link
                  href="/inquiry"
                  className="inline-flex min-h-[48px] items-center gap-2 bg-apple-primary text-white hover:bg-apple-primary-focus px-7 py-3 rounded-full text-[15px] font-semibold transition-colors shadow-lg"
                >
                  온라인 상담·견적 문의 <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/inquiry#consult-chat"
                  className="inline-flex min-h-[48px] items-center gap-2 bg-white/12 text-white hover:bg-white/22 border border-white/30 px-6 py-3 rounded-full text-[15px] font-semibold transition-colors backdrop-blur-sm"
                >
                  <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                  채팅방 빠른 안내
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] items-center gap-1 text-white/90 hover:text-apple-primary-on-dark hover:underline px-4 py-2.5 text-[15px] font-semibold transition-colors"
                >
                  사업분야 보기 <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Magnetic>
            </div>
          </FadeUp>

          {/* Desktop / Tablet Floating Stats Bar (normal flow, zero CTA overlap) */}
          <FadeUp delay={0.7}>
            <div className="mt-14 lg:mt-16 w-full max-w-6xl mx-auto hidden md:block">
              <div className="bg-white rounded-[18px] p-2 shadow-[0_12px_36px_rgb(0,0,0,0.18)] border border-white/80">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
                  {rawHighlights.map((h, idx) => (
                    <HeroCounterItem
                      key={idx}
                      value={h.value}
                      suffix={h.suffix}
                      title={h.title}
                      desc={h.description}
                      duration={2 + idx * 0.2}
                    />
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── 1.5 CORE VALUES (White) ─── */}
      <section className="relative w-full py-16 md:py-24 bg-white border-b border-apple-hairline">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Mobile Only Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14 md:hidden">
            {rawHighlights.map((h, idx) => (
              <CounterItem
                key={idx}
                value={h.value}
                suffix={h.suffix}
                title={h.title}
                desc={h.description}
                duration={2 + idx * 0.2}
              />
            ))}
          </div>

          <div className="text-center mb-14">
            <span className="section-badge">CORE VALUES</span>
            <h2 className="text-apple-display-lg text-apple-ink font-bold mb-4">{coreValuesTitle}</h2>
            <p className="text-apple-lead-airy text-apple-ink-muted-80 max-w-2xl mx-auto whitespace-pre-line">
              {coreValuesSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((cv, idx) => {
              const IconComp = IconMap[cv.icon] || Shield;
              const bgColors = ["bg-emerald-100", "bg-amber-100", "bg-purple-100"];
              const textColors = ["text-emerald-600", "text-amber-600", "text-purple-600"];
              const hoverBgs = ["group-hover:bg-emerald-500", "group-hover:bg-amber-500", "group-hover:bg-purple-600"];
              const shadowColors = [
                "group-hover:shadow-emerald-500/30",
                "group-hover:shadow-amber-500/30",
                "group-hover:shadow-purple-600/30",
              ];
              return (
                <TiltWrapper
                  key={idx}
                  className="group relative bg-apple-canvas-parchment p-8 sm:p-10 rounded-[24px] border border-apple-divider-soft overflow-hidden transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,102,204,0.1)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-apple-canvas-parchment to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div
                      className={`w-20 h-20 ${bgColors[idx % 3]} rounded-[20px] flex items-center justify-center mb-6 ${hoverBgs[idx % 3]} group-hover:-translate-y-2 group-hover:shadow-lg ${shadowColors[idx % 3]} transition-all duration-500`}
                    >
                      <IconComp
                        className={`w-10 h-10 ${textColors[idx % 3]} group-hover:text-white transition-colors duration-500`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-apple-display-md font-bold mb-3 text-apple-ink">{cv.title}</h3>
                    <p className="text-apple-body text-apple-ink-muted-80 whitespace-pre-line">{cv.description}</p>
                  </div>
                </TiltWrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 2. TRUST & PARTNERS SECTION (Parchment) ─── */}
      <section className="relative w-full py-20 bg-apple-canvas-parchment overflow-hidden">
        <div className="w-full text-center overflow-hidden">
          <FadeUp className="px-6">
            <span className="section-badge">TRUST &amp; PARTNERS</span>
            <h2 className="text-apple-display-lg text-apple-ink font-bold mb-5">{partnersTitle}</h2>
            <p className="text-apple-lead-airy text-apple-ink-muted-80 max-w-3xl mx-auto mb-14 whitespace-pre-line">
              {partnersSubtitle}
            </p>
          </FadeUp>

          <div className="relative w-full max-w-[100vw] overflow-hidden mb-14">
            <div className="flex w-max animate-marquee gap-8 items-center">
              {[...partners, ...partners, ...partners].map((partner, idx) => (
                <div
                  key={`top-${idx}`}
                  className="flex flex-col items-center justify-center py-8 bg-white rounded-apple-lg border border-apple-hairline shadow-sm w-56 md:w-72 flex-shrink-0"
                >
                  <div className="relative w-40 h-20 md:w-56 md:h-28 mb-2">
                    <Image src={partner.logoUrl} alt={partner.name} fill className="object-contain" unoptimized />
                  </div>
                  <span className="text-[14px] md:text-[16px] text-apple-ink-muted-80 font-bold tracking-wide">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/about#history"
            className="text-apple-primary hover:text-apple-primary-focus font-semibold inline-flex items-center justify-center gap-1.5"
          >
            운영 사례 및 연혁 보기 <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ─── 3. PREMIUM SERVICES (White) ─── */}
      <section className="relative w-full py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <FadeUp className="text-center mb-16">
            <span className="section-badge">TOTAL SOLUTIONS</span>
            <h2 className="text-apple-display-lg text-apple-ink font-bold mb-5">{servicesTitle}</h2>
            <p className="text-apple-lead-airy text-apple-ink-muted-80 max-w-3xl mx-auto whitespace-pre-line">
              {servicesSubtitle}
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((svc, idx) => {
              const IconComp = IconMap[svc.icon] || Shield;
              const bgColors = ["bg-blue-100", "bg-orange-100", "bg-emerald-100"];
              const textColors = ["text-apple-primary", "text-orange-600", "text-emerald-600"];
              const hoverBgs = ["group-hover:bg-apple-primary", "group-hover:bg-orange-500", "group-hover:bg-emerald-500"];
              const linkColors = [
                "text-apple-primary hover:text-apple-primary-focus",
                "text-orange-600 hover:text-orange-700",
                "text-emerald-600 hover:text-emerald-700",
              ];
              return (
                <div
                  key={idx}
                  className="bg-apple-canvas-parchment p-8 sm:p-10 rounded-apple-lg border border-apple-divider-soft flex flex-col justify-between group hover:shadow-lg transition-shadow duration-300"
                >
                  <div>
                    <div
                      className={`w-16 h-16 ${bgColors[idx % 3]} rounded-full flex items-center justify-center mb-8 ${hoverBgs[idx % 3]} transition-colors duration-300`}
                    >
                      <IconComp
                        className={`w-8 h-8 ${textColors[idx % 3]} group-hover:text-white transition-colors duration-300`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-apple-display-md font-bold mb-4 text-apple-ink">{svc.title}</h3>
                    <p className="text-apple-body text-apple-ink-muted-80 mb-8 whitespace-pre-line">{svc.description}</p>
                  </div>
                  <Link href={svc.link} className={`${linkColors[idx % 3]} text-apple-body-strong flex items-center mt-auto`}>
                    서비스 자세히 보기 <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 3.5 BUSINESS NEWS SECTION (R2, Parchment) ─── */}
      <HomeBusinessNewsSection items={newsItems} />

      {/* ─── 3.6 CORPORATE PR VIDEO & CONSULTATION GUIDE (White) ─── */}
      <section className="relative w-full py-20 bg-white border-b border-apple-hairline">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <FadeUp className="lg:col-span-7 flex flex-col justify-center">
              <span className="section-badge mb-4 w-fit">CORPORATE VIDEO</span>
              <h2 className="text-apple-display-md text-apple-ink font-bold mb-4">{prTitle}</h2>
              <p className="text-apple-body text-apple-ink-muted-80 mb-7 whitespace-pre-line">{prDescription}</p>
              <VideoPlayer videoId={prVideoId} />
            </FadeUp>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] bg-[#0A2540] text-white p-8 sm:p-10 shadow-[0_18px_40px_rgba(10,37,64,0.16)] border border-[#1A365D]">
                <span className="section-badge-dark">CONSULTATION DESK</span>
                <h3 className="text-2xl sm:text-[28px] font-bold leading-snug mb-4">
                  시설별 맞춤 견적과
                  <br />
                  고용부담금 감면 안내
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed mb-7">
                  건물종합관리(FM), 경비·보안, 위생미화·방역, 저수조 청소부터 장애인표준사업장 연계고용 감면까지
                  케이두레 상담 채팅 어시스턴트와 온라인 접수 창구에서 즉시 확인하세요.
                </p>

                <ul className="space-y-3 mb-8 text-sm text-slate-100">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#63B3ED] shrink-0" aria-hidden="true" />
                    <span>채팅방에서 서비스·인증·부담금 감면 내용 사전 안내</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#63B3ED] shrink-0" aria-hidden="true" />
                    <span>원클릭으로 상담 접수 폼 자동 입력 및 전담 담당자 배정</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#63B3ED] shrink-0" aria-hidden="true" />
                    <span>평일 09:00~18:00 유선 상담 ({ctaPhone}) 병행 지원</span>
                  </li>
                </ul>

                <div className="flex flex-col gap-3">
                  <Link
                    href="/inquiry#consult-chat"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0055CC] hover:bg-[#0066FF] text-white px-6 py-3 text-[15px] font-semibold transition-colors"
                  >
                    <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                    채팅방 빠른 상담 시작하기
                  </Link>
                  <Link
                    href="/inquiry"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white px-6 py-3 text-[15px] font-semibold transition-colors"
                  >
                    온라인 상담·견적 접수 바로가기
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── NEW: RealWorld Showcase ─── */}
      <RealWorldShowcase />

      {/* ─── 4. PROMOTIONAL FEATURES (White) ─── */}
      <section className="py-20 bg-white border-y border-apple-hairline">
        <div className="container mx-auto px-6">
          <PromotionalFeatures />
        </div>
      </section>

      {/* ─── 5. PROCESS SECTION (Parchment) ─── */}
      <section className="relative w-full py-20 bg-apple-canvas-parchment">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <FadeUp>
            <span className="section-badge">PROCESS</span>
            <h2 className="text-apple-display-lg text-apple-ink font-bold mb-5">{processTitle}</h2>
            <p className="text-apple-lead-airy text-apple-ink-muted-80 max-w-3xl mx-auto mb-16 whitespace-pre-line">
              {processSubtitle}
            </p>
          </FadeUp>

          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center max-w-5xl mx-auto mb-14 gap-8 md:gap-4">
            <div className="hidden md:block absolute top-8 left-12 right-12 h-0.5 bg-apple-divider-soft z-0" />

            {processSteps.map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center w-full md:w-48">
                <div className="w-16 h-16 rounded-full bg-apple-primary text-white flex items-center justify-center text-apple-title-lg font-bold shadow-[0_4px_16px_rgba(10,37,64,0.2)] mb-5 ring-4 ring-apple-canvas-parchment">
                  {item.stepNumber}
                </div>
                <h3 className="text-apple-body-strong text-apple-ink mb-2">{item.title}</h3>
                <p className="text-apple-caption text-apple-ink-muted-80 leading-relaxed whitespace-pre-line">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/inquiry"
            className="inline-flex min-h-[48px] items-center gap-2 bg-apple-primary text-white hover:bg-apple-primary-focus px-8 py-3.5 rounded-full text-[16px] font-semibold transition-colors shadow-md"
          >
            현장 진단 및 상담 요청하기
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ─── 6. KPI DASHBOARD SECTION (White) ─── */}
      <section className="relative w-full py-20 bg-white border-t border-apple-hairline">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <FadeUp>
            <span className="section-badge">KPI &amp; SAFETY</span>
            <h2 className="text-apple-display-lg text-apple-ink font-bold mb-5">숫자와 인증으로 증명하는 운영 역량</h2>
            <p className="text-apple-lead-airy text-apple-ink-muted-80 max-w-3xl mx-auto mb-14">
              투명한 KPI 관리와 엄격한 국내외 인증을 통해 서비스 품질을 객관적으로 입증합니다.
            </p>
          </FadeUp>

          <div className="mb-12">
            <KPIDashboard />
          </div>

          <div className="border-t border-apple-divider-soft pt-20 mb-14">
            <h3 className="text-apple-display-md text-apple-ink font-bold mb-5">현장 안전과 품질을 놓치지 않는 운영 체계</h3>
            <p className="text-apple-lead-airy text-apple-ink-muted-80 max-w-3xl mx-auto mb-12">
              본사와 현장이 분리되지 않는 관리 구조로 위험요소를 사전에 점검하고, 문제가 생기기 전에 대응합니다.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
              <div className="bg-apple-canvas-parchment p-8 rounded-apple-lg border border-apple-hairline shadow-sm text-left flex flex-col justify-center">
                <div className="w-12 h-12 rounded-full bg-apple-primary/10 flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-apple-primary" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-semibold text-apple-ink mb-3">위험요소 사전 점검</h4>
                <p className="text-[15px] text-apple-ink-muted-80">현장 중심 점검 체계로 잠재 리스크를 미리 확인합니다.</p>
              </div>

              <div className="bg-apple-canvas-parchment p-8 rounded-apple-lg border border-apple-hairline shadow-sm text-left flex flex-col justify-center">
                <div className="w-12 h-12 rounded-full bg-apple-primary/10 flex items-center justify-center mb-6">
                  <Building className="w-6 h-6 text-apple-primary" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-semibold text-apple-ink mb-3">본사-현장 실시간 대응</h4>
                <p className="text-[15px] text-apple-ink-muted-80">현장관리팀과 본사가 긴밀히 연결되어 빠르게 대응합니다.</p>
              </div>

              <div className="bg-apple-canvas-parchment p-8 rounded-apple-lg border border-apple-hairline shadow-sm text-left flex flex-col justify-center">
                <div className="w-12 h-12 rounded-full bg-apple-primary/10 flex items-center justify-center mb-6">
                  <BarChart className="w-6 h-6 text-apple-primary" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-semibold text-apple-ink mb-3">정기 교육 및 보고 체계</h4>
                <p className="text-[15px] text-apple-ink-muted-80">일일 TBM, 정기 교육, 보고 체계를 통해 안정적인 운영 품질을 유지합니다.</p>
              </div>
            </div>

            <SafetyFeedbackLoop />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Magnetic>
              <Link
                href="/about#history"
                className="inline-flex min-h-[48px] items-center justify-center bg-apple-canvas-parchment text-apple-primary border border-apple-hairline hover:bg-white px-8 py-3.5 rounded-full text-[16px] font-semibold transition-colors"
              >
                안전 운영 체계 및 인증 보기
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/inquiry"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-apple-primary text-white hover:bg-apple-primary-focus px-8 py-3.5 rounded-full text-[16px] font-semibold transition-colors"
              >
                현장 운영 상담 문의하기
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ─── 7. VISION QUOTE & CONVERSION CTA (Deep Navy) ─── */}
      <section className="relative w-full py-20 bg-[#0A2540] flex flex-col items-center">
        <div className="container mx-auto px-6 text-center">
          <span className="section-badge-dark">CONTACT K-DOORE</span>
          <h2 className="text-apple-display-lg text-white font-bold mb-5">{ctaTitle}</h2>
          <p className="text-apple-lead text-slate-300 mb-10 max-w-2xl mx-auto whitespace-pre-line">{ctaSubtitle}</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Magnetic>
              <Link
                href="/inquiry"
                className="min-h-[52px] bg-apple-primary text-white hover:bg-apple-primary-focus px-8 py-3.5 rounded-full text-[16px] font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-lg"
              >
                <BarChart className="w-5 h-5" aria-hidden="true" /> 온라인 상담·견적 요청
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/inquiry#consult-chat"
                className="min-h-[52px] bg-white/10 text-white border border-white/25 hover:bg-white/20 px-8 py-3.5 rounded-full text-[16px] font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageSquareText className="w-5 h-5" aria-hidden="true" /> 채팅방 빠른 안내
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={`tel:${ctaPhone}`}
                className="min-h-[52px] bg-apple-surface-tile-2 text-white border border-white/20 hover:bg-[#234876] px-8 py-3.5 rounded-full text-[16px] font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" aria-hidden="true" /> 대표전화 {ctaPhone}
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ─── 8. BRAND IDENTITY (White) ─── */}
      <section className="relative w-full py-24 bg-white border-t border-apple-divider-soft">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-badge">PARTNERSHIP</span>
            <h2 className="text-apple-display-lg text-apple-ink font-bold mb-4">함께 오래 가는 운영 파트너</h2>
            <p className="text-apple-body text-apple-ink-muted-80">고객 신뢰와 상생의 가치를 바탕으로 성장합니다</p>
          </div>
          <DiagramBrandIdentity />
        </div>
      </section>

      {/* ─── 9. COMPANY TIMELINE (Parchment) ─── */}
      <section className="relative w-full pb-32 pt-20 bg-apple-canvas-parchment border-t border-apple-hairline">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-badge">HISTORY</span>
            <h2 className="text-apple-display-lg text-apple-ink font-bold mb-4">끊임없는 성장의 발자취</h2>
          </div>
          <CompanyTimeline />
          <div className="text-center mt-12">
            <Link
              href="/about"
              className="text-apple-primary hover:text-apple-primary-focus font-semibold inline-flex items-center justify-center gap-1.5"
            >
              상세 연혁 및 회사 소개 보기 <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
