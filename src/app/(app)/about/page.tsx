import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, MapPin, Phone, Mail, Clock, ArrowRight, MessageSquareText, ExternalLink } from "lucide-react";
import { getPayload } from "payload";
import config from "@payload-config";
import TimelineSection, { type TimelineEntry } from "@/components/TimelineSection";
import CertificationsGallery, { type CertificationItem } from "@/components/CertificationsGallery";

interface MediaUpload {
  url?: string | null;
}

interface AboutGlobalData {
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  heroBgImage?: string | MediaUpload | null;
  timeline?: TimelineEntry[] | null;
  certifications?: CertificationItem[] | null;
  address?: string | null;
  addressDetail?: string | null;
  phone?: string | null;
  email?: string | null;
  hours?: string | null;
  mapIframe?: string | null;
}

const VERIFIED_ADDRESS = "서울특별시 강서구 강서로 468, 7층 701호 (등촌동)";
const VERIFIED_ADDRESS_DETAIL = "케이두레 본사 (지하철 9호선 등촌역 3번 출구 도보 5분)";
const VERIFIED_PHONE = "02-2668-0311";
const VERIFIED_MAP_IFRAME =
  "https://map.google.com/maps?q=%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C+%EA%B0%95%EC%84%9C%EA%B5%AC+%EA%B0%95%EC%84%9C%EB%A1%9C+468&output=embed&hl=ko&z=15";

function normalizeAddress(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed.includes("등촌로 51바길") || trimmed.includes("51바길") || trimmed.includes("566-5")) {
    return VERIFIED_ADDRESS;
  }
  return trimmed;
}

function normalizeAddressDetail(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed.includes("566-5") || trimmed.includes("등촌로 51바길")) {
    return VERIFIED_ADDRESS_DETAIL;
  }
  return trimmed;
}

function normalizePhone(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "1588-0000" || trimmed === "1544-7673") {
    return VERIFIED_PHONE;
  }
  return trimmed;
}

function normalizeMapIframe(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim();
  if (
    !trimmed ||
    trimmed.includes("IOq") ||
    trimmed.includes("등촌로51바길") ||
    trimmed.includes("등촌로 51바길") ||
    /[^\x20-\x7E]/.test(trimmed)
  ) {
    return VERIFIED_MAP_IFRAME;
  }
  return trimmed;
}

function normalizeHeroImage(media: string | MediaUpload | null | undefined): string {
  if (!media) return "/images/legacy/slide_about.jpg";
  if (typeof media === "string") return media.trim() || "/images/legacy/slide_about.jpg";
  return media.url?.trim() || "/images/legacy/slide_about.jpg";
}

export const revalidate = 60;

export default async function AboutPage() {
  let cmsData: AboutGlobalData | null = null;
  const dbUrl = process.env.POSTGRES_URL;
  if (dbUrl && !dbUrl.includes("placeholder")) {
    try {
      const payload = await getPayload({ config });
      cmsData = (await payload.findGlobal({ slug: "about" })) as AboutGlobalData;
    } catch (e) {
      console.warn("Payload DB connection failed", e);
    }
  }

  const address = normalizeAddress(cmsData?.address);
  const addressDetail = normalizeAddressDetail(cmsData?.addressDetail);
  const phone = normalizePhone(cmsData?.phone);
  const email = cmsData?.email?.trim() || "kedure@hanmail.net";
  const hours = cmsData?.hours?.trim() || "평일 09:00 - 18:00 (주말/공휴일 휴무)";
  const mapIframeSrc = normalizeMapIframe(cmsData?.mapIframe);

  const defaultCertifications: CertificationItem[] = [
    { id: "8.png", name: "대통령 표창" },
    { id: "2.png", name: "사회적가치 측정 우수" },
    { id: "3.png", name: "장애인 표준사업장" },
    { id: "4.png", name: "사회적기업 인증" },
    { id: "5.png", name: "주택관리업 등록" },
    { id: "6.png", name: "영업신고증" },
    { id: "7.png", name: "허가증" },
    { id: "9.jpg", name: "기타 인증" },
  ];

  const certifications =
    cmsData?.certifications && cmsData.certifications.length > 0
      ? cmsData.certifications
      : defaultCertifications;

  return (
    <main className="min-h-screen bg-gray-50 pt-16 pb-12">
      {/* 1. 히어로 배너 */}
      <div className="bg-apple-surface-tile-1 text-white py-24 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-apple-surface-tile-1">
          <Image
            src={normalizeHeroImage(cmsData?.heroBgImage)}
            alt="케이두레 본사 및 회사소개 배너"
            fill
            className="object-cover opacity-40 mix-blend-luminosity"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-apple-surface-tile-1 via-apple-surface-tile-1/80 to-transparent" />
        </div>
        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
          <span className="section-badge-dark">ABOUT K-DOORE</span>
          <h1 className="text-apple-display-lg md:text-apple-hero-display font-bold mb-6">
            {cmsData?.heroTitle?.trim() || "더 멀리 함께하는 기업! 케이두레"}
          </h1>
          <p className="text-apple-lead-airy text-apple-body-muted max-w-2xl mx-auto">
            {cmsData?.heroSubtitle?.trim() || "고객만족을 위하고 새로운 도약을 준비하는 건물종합관리 전문기업 케이두레"}
          </p>
        </div>
      </div>

      {/* 2. 회사 연혁 (Timeline Section) */}
      <div id="history">
        <TimelineSection timelineData={cmsData?.timeline} />
      </div>

      {/* 3. 인증 및 허가 갤러리 */}
      <section id="certifications" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-8 h-8 text-blue-600" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">보유 인증 및 허가</h2>
          </div>

          <CertificationsGallery items={certifications} />
        </div>
      </section>

      {/* 4. 오시는 길 & 온라인 상담 안내 */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center shadow-sm">
              <MapPin className="w-8 h-8 text-blue-600" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">오시는 길</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200">
            <div className="space-y-7 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-5">본사 (서울특별시 강서구)</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 shrink-0">
                      <MapPin className="w-5 h-5 text-blue-700" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{address}</p>
                      <p className="text-gray-600 text-sm mt-0.5">{addressDetail}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4 shrink-0">
                      <Phone className="w-5 h-5 text-green-700" aria-hidden="true" />
                    </div>
                    <a href={`tel:${phone}`} className="text-gray-900 font-semibold hover:text-apple-primary">
                      {phone}
                    </a>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4 shrink-0">
                      <Mail className="w-5 h-5 text-purple-700" aria-hidden="true" />
                    </div>
                    <a href={`mailto:${email}`} className="text-gray-900 font-medium hover:text-apple-primary">
                      {email}
                    </a>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center mr-4 shrink-0">
                      <Clock className="w-5 h-5 text-slate-700" aria-hidden="true" />
                    </div>
                    <p className="text-gray-800 text-sm sm:text-base">{hours}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://map.kakao.com/link/search/서울특별시 강서구 강서로 468"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm font-semibold text-gray-800 hover:border-apple-primary hover:text-apple-primary transition-colors"
                >
                  카카오맵에서 보기
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="https://map.naver.com/p/search/서울특별시 강서구 강서로 468"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm font-semibold text-gray-800 hover:border-apple-primary hover:text-apple-primary transition-colors"
                >
                  네이버 지도 보기
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="h-[320px] md:h-full min-h-[320px] rounded-xl overflow-hidden shadow-inner border border-gray-200 bg-gray-100">
              <iframe
                src={mapIframeSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="케이두레 본사 위치 지도"
              />
            </div>
          </div>

          {/* 상담 및 채팅 안내 배너 */}
          <div className="mt-12 rounded-2xl bg-[#0A2540] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="section-badge-dark">CONSULTATION</span>
              <h3 className="text-2xl font-bold mb-2">온라인 상담 및 채팅 안내를 이용해 보세요</h3>
              <p className="text-slate-300 text-sm sm:text-base">
                건물종합관리 견적, 현장 방문 진단, 장애인표준사업장 부담금 감면 문의를 바로 접수하실 수 있습니다.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/inquiry#consult-chat"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                채팅방 안내
              </Link>
              <Link
                href="/inquiry"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-apple-primary hover:bg-apple-primary-focus px-6 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                온라인 상담 및 채팅 안내
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
