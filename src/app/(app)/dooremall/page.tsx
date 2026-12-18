import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  ArrowUpRight,
  Package,
  Truck,
  ShieldCheck,
  ArrowRight,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import { getPayload } from "payload";
import config from "@payload-config";

interface MediaUpload {
  url?: string | null;
}

interface BenefitEntry {
  icon?: string | null;
  title?: string | null;
  desc?: string | null;
}

interface ProductEntry {
  title?: string | null;
  desc?: string | null;
  image?: string | MediaUpload | null;
}

interface DooremallGlobalData {
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  heroBgImage?: string | MediaUpload | null;
  linkUrl?: string | null;
  linkText?: string | null;
  benefitsTitle?: string | null;
  benefitsSubtitle?: string | null;
  benefits?: BenefitEntry[] | null;
  productsTitle?: string | null;
  productsSubtitle?: string | null;
  products?: ProductEntry[] | null;
}

export const metadata = {
  title: "두레몰 소개 | K-Doore",
};

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Package,
  Truck,
};

const VERIFIED_PRODUCT_IMAGES = [
  "/images/legacy/gallery_1626228315.jpg",
  "/images/legacy/gallery_1626228350.jpg",
  "/images/legacy/gallery_1626228355.jpg",
  "/images/services/service-2.jpg",
];

function resolveLocalImage(image: string | MediaUpload | null | undefined, fallback: string): string {
  const raw = typeof image === "string" ? image.trim() : image?.url?.trim() || "";
  if (!raw || raw.includes("images.unsplash.com") || raw.includes("banner_1626171431")) {
    return fallback;
  }
  return raw;
}

export const revalidate = 60;

export default async function DooremallPage() {
  let cmsData: DooremallGlobalData | null = null;
  const dbUrl = process.env.POSTGRES_URL;
  if (dbUrl && !dbUrl.includes("placeholder")) {
    try {
      const payload = await getPayload({ config });
      cmsData = (await payload.findGlobal({ slug: "dooremall" })) as DooremallGlobalData;
    } catch (e) {
      console.warn("Payload DB connection failed", e);
    }
  }

  const defaultBenefits: BenefitEntry[] = [
    {
      icon: "ShieldCheck",
      title: "믿을 수 있는 품질",
      desc: "철저한 검수를 거친 우수한 품질의 제품만을 엄선하여 공급합니다.",
    },
    {
      icon: "Package",
      title: "맞춤형 대량 공급",
      desc: "기업 및 관공서의 수요에 맞춘 대용량 포장 및 안정적인 물량 확보가 가능합니다.",
    },
    {
      icon: "Truck",
      title: "신속하고 정확한 배송",
      desc: "전국 어디든 고객이 원하는 장소와 시간에 정확하게 납품합니다.",
    },
  ];

  const benefits =
    cmsData?.benefits && cmsData.benefits.length > 0 ? cmsData.benefits : defaultBenefits;

  const defaultProducts: ProductEntry[] = [
    {
      title: "위생용품 및 점보롤",
      desc: "관공서 및 기업용 대용량 화장지, 핸드타올, 위생용품",
      image: { url: "/images/legacy/gallery_1626228315.jpg" },
    },
    {
      title: "근무복 및 피복류",
      desc: "경비, 미화, 시설관리 등 직무별 맞춤형 특수 근무복",
      image: { url: "/images/legacy/gallery_1626228350.jpg" },
    },
    {
      title: "복사용지 및 사무용품",
      desc: "업무 효율을 높이는 최고급 복사용지 및 각종 전산용품",
      image: { url: "/images/legacy/gallery_1626228355.jpg" },
    },
    {
      title: "청소장비 및 세제",
      desc: "건물 관리에 최적화된 산업용 청소 장비 및 친환경 약품",
      image: { url: "/images/services/service-2.jpg" },
    },
  ];

  const products =
    cmsData?.products && cmsData.products.length > 0 ? cmsData.products : defaultProducts;

  const dooremallUrl = cmsData?.linkUrl?.trim() || "http://www.dooremall.kr";

  return (
    <main className="bg-apple-canvas-parchment text-apple-ink min-h-screen pt-16 pb-12">
      {/* Hero Section */}
      <section className="relative bg-apple-surface-tile-1 text-white py-24 md:py-28 overflow-hidden border-b border-apple-divider-soft">
        <div className="absolute inset-0 z-0">
          <Image
            src={resolveLocalImage(cmsData?.heroBgImage, "/images/legacy/main_banner_2.jpg")}
            alt="두레몰 배너 배경"
            fill
            className="object-cover opacity-30 mix-blend-luminosity"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-apple-surface-tile-1 via-apple-surface-tile-1/85 to-transparent" />
        </div>
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-apple-primary text-white mb-7 shadow-[0_0_40px_rgba(41,151,255,0.4)]">
            <ShoppingBag className="w-10 h-10" aria-hidden="true" />
          </div>
          <h1 className="text-apple-display-lg md:text-apple-hero-display font-bold mb-6 tracking-tight">
            {cmsData?.heroTitle?.trim() || "두레몰"}
          </h1>
          <p className="text-apple-lead-airy text-slate-200 max-w-2xl mx-auto whitespace-pre-wrap mb-10">
            {cmsData?.heroSubtitle?.trim() ||
              "사회적기업 케이두레가 운영하는 기업 전용 쇼핑몰.\n기업에 필요한 모든 물품을 두레몰에서 편리하게 구매하고\n공공기관 우선구매 및 ESG 가치 실현까지 함께하세요."}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href={dooremallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 bg-apple-primary hover:bg-apple-primary-focus text-white px-8 py-3.5 rounded-full text-[16px] font-semibold transition-all shadow-lg"
            >
              {cmsData?.linkText?.trim() || "두레몰 공식 홈페이지 가기"}
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <Link
              href="/inquiry"
              className="inline-flex min-h-[48px] items-center gap-2 bg-white/12 hover:bg-white/22 border border-white/25 text-white px-7 py-3.5 rounded-full text-[16px] font-semibold transition-colors"
            >
              대량 납품·우선구매 견적 문의
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 특징 및 혜택 */}
      <section className="py-20 md:py-24 bg-apple-canvas">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14">
            <span className="section-badge">BENEFITS</span>
            <h2 className="text-apple-display-md font-bold mb-4 text-apple-ink">
              {cmsData?.benefitsTitle?.trim() || "두레몰 이용 혜택"}
            </h2>
            <p className="text-apple-body text-apple-ink-muted-80">
              {cmsData?.benefitsSubtitle?.trim() || "합리적인 가격과 확실한 감면 혜택을 동시에 누리세요."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => {
              const Icon = ICON_MAP[benefit.icon ?? ""] || ShieldCheck;
              return (
                <div
                  key={idx}
                  className="bg-apple-canvas-parchment p-8 sm:p-10 rounded-apple-lg border border-apple-hairline hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-apple-hairline text-apple-primary">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-apple-ink">{benefit.title}</h3>
                  <p className="text-apple-body text-apple-ink-muted-80">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 제품 갤러리/카테고리 */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex justify-between items-end mb-12 gap-4">
            <div>
              <span className="section-badge">PRODUCTS</span>
              <h2 className="text-apple-display-md font-bold mb-3 text-apple-ink">
                {cmsData?.productsTitle?.trim() || "주요 취급 품목"}
              </h2>
              <p className="text-apple-body text-apple-ink-muted-80">
                {cmsData?.productsSubtitle?.trim() || "다양한 맞춤형 물품을 공급하고 있습니다."}
              </p>
            </div>
            <a
              href={dooremallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center text-apple-primary hover:text-apple-primary-focus font-semibold shrink-0"
            >
              전체 상품 보기 <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => {
              const fallbackImg = VERIFIED_PRODUCT_IMAGES[idx % VERIFIED_PRODUCT_IMAGES.length];
              const imgSrc = resolveLocalImage(product.image, fallbackImg);
              return (
                <div key={idx} className="group bg-white rounded-apple-lg border border-apple-hairline p-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative aspect-square rounded-apple-md overflow-hidden mb-4 border border-apple-divider-soft bg-gray-100">
                    <Image
                      src={imgSrc}
                      alt={product.title || `두레몰 취급 품목 ${idx + 1}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-apple-ink">{product.title}</h3>
                  <p className="text-sm text-apple-ink-muted-80 line-clamp-2">{product.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center md:hidden">
            <a
              href={dooremallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-apple-primary font-semibold px-6 py-3 rounded-full border border-apple-primary bg-white"
            >
              전체 상품 보기 <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 하단 B2B 납품 상담 CTA */}
      <section className="py-16 bg-white border-t border-apple-hairline">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="rounded-2xl bg-[#0A2540] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="section-badge-dark">B2B PROCUREMENT</span>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                기업·관공서 대량 납품 및 우선구매 상담
              </h2>
              <p className="text-slate-200 text-sm sm:text-base">
                정기 소모품 공급, 근무복 단체 주문, 사회적기업 우선구매 증빙 서류 안내를 받아보세요.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/inquiry#consult-chat"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                채팅방 안내
              </Link>
              <Link
                href="/inquiry"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-apple-primary hover:bg-apple-primary-focus px-6 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                B2B 납품 상담 요청
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
