import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquareText, Newspaper } from "lucide-react";
import styles from "./page.module.css";

export const metadata = {
  title: "홍보센터 · 현장 갤러리 | K-Doore",
};

const galleryItems = [
  { src: "/images/prcenter/gallery_1626228315.jpg", title: "현장 보안 및 출입관리 운영" },
  { src: "/images/prcenter/gallery_1626228350.jpg", title: "공용 공간 환경미화 현장" },
  { src: "/images/prcenter/gallery_1626228355.jpg", title: "시설물 정기 안전 점검" },
  { src: "/images/prcenter/gallery_1626228361.jpg", title: "맞춤형 인력 지원 및 교육" },
  { src: "/images/prcenter/gallery_1626228413.jpg", title: "전문 소독·방역 위생 작업" },
  { src: "/images/prcenter/gallery_1626228418.jpg", title: "저수조 고압 세척 및 수질관리" },
  { src: "/images/prcenter/gallery_1626228423.jpg", title: "사회적 가치 실현 현장" },
  { src: "/images/prcenter/gallery_1626228429.jpg", title: "공공기관 시설 운영 파트너십" },
  { src: "/images/prcenter/gallery_1626228436.jpg", title: "Daily TBM 현장 안전 점검" },
];

export default function PRCenterPage() {
  return (
    <div className="bg-canvas text-ink min-h-screen overflow-x-clip">
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className="container-wide">
          <span className="section-badge-dark">PR GALLERY · 현장 갤러리</span>
          <h1 className={styles.heroTitle}>홍보센터 · 현장 갤러리</h1>
          <p className={styles.heroSubtitle}>
            케이두레의 다양한 활동과 건물종합관리 현장을 사진으로 확인하세요.
          </p>
          <div className={styles.heroActions}>
            <Link
              href="/prcenter"
              className="btn-pill-primary focus-visible:outline-[#63B3ED]"
            >
              <Newspaper className="w-4 h-4" aria-hidden="true" />
              <span>소식·채용 피드 보기</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/news"
              className="btn-pill-outline-dark focus-visible:outline-[#63B3ED]"
            >
              <span>사업 소식 보러가기</span>
            </Link>
            <Link
              href="/inquiry"
              className="btn-pill-outline-dark focus-visible:outline-[#63B3ED]"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              <span>온라인 상담 문의</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={`${styles.gallerySection} bg-canvas-parchment`}>
        <div className="container-wide">
          <div className={styles.galleryGrid}>
            {galleryItems.map((item, index) => (
              <div key={item.src} className={styles.galleryItem}>
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className={`${styles.galleryImage} object-cover`}
                  unoptimized
                />
                <div className={styles.overlay}>
                  <span className={styles.overlayBadge}>현장 스케치 0{index + 1}</span>
                  <p className={styles.overlayTitle}>{item.title}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.ctaBanner}>
            <div>
              <h2 className={styles.ctaTitle}>케이두레의 최신 사업 소식과 상담 안내</h2>
              <p className={styles.ctaDesc}>
                안전보건관리계획, 통합 FM 운영, 사회적기업 우선구매 혜택을 확인하고 바로 상담을 요청하세요.
              </p>
            </div>
            <div className={styles.ctaButtons}>
              <Link href="/prcenter" className="btn-pill-secondary">
                <span>소식·채용 피드 보기</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/inquiry" className="btn-pill-primary">
                <span>상담·견적 문의</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
