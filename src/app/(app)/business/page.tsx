import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageSquareText } from "lucide-react";
import styles from "./page.module.css";

export const metadata = {
  title: "사업분야 | K-Doore",
};

const businessAreas = [
  {
    id: 1,
    title: "경비/보안관리",
    image: "/images/business/1626229925.jpg",
  },
  {
    id: 2,
    title: "청소미화",
    image: "/images/business/1626229930.jpg",
  },
  {
    id: 3,
    title: "시설관리(유지보수)",
    image: "/images/business/1626229933.jpg",
  },
  {
    id: 4,
    title: "공동주택관리",
    image: "/images/business/1626229940.jpg",
  },
  {
    id: 5,
    title: "CCTV 관제",
    image: "/images/business/1626229949.jpg",
  },
  {
    id: 6,
    title: "주차관리",
    image: "/images/business/1626229956.jpg",
  },
  {
    id: 7,
    title: "콜센터",
    image: "/images/business/1626229964.jpg",
  },
  {
    id: 8,
    title: "근로자파견",
    image: "/images/business/1626229968.jpg",
  },
  {
    id: 9,
    title: "안내서비스",
    image: "/images/business/1626229972.jpg",
  },
];

export default function BusinessPage() {
  return (
    <div className="bg-canvas text-ink overflow-x-clip">
      {/* Hero Section */}
      <section className={`${styles.heroSection} bg-surface-tile-2 text-on-dark`}>
        <div className={styles.heroBackground}>
          <Image
            src="/images/business/1626242353.jpg"
            alt="케이두레 건물종합관리 및 인력파견 배너"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroContent}>
          <span className="section-badge-dark">TOTAL BUILDING CARE</span>
          <h1 className={styles.heroTitle}>건물종합관리 및 인력파견</h1>
          <p className={`${styles.heroSubtitle} text-body-muted`}>
            전문적인 서비스로 건물의 가치와 운영 안전성을 높입니다
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/services"
              className="btn-pill-outline-dark focus-visible:outline-[#63B3ED]"
            >
              <span>세부 과업지시서(6대 핵심 분야) 보기</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Building Management Section */}
      <section className={`${styles.sectionPadding} bg-canvas-parchment`}>
        <div className="container-wide">
          <div className={styles.sectionHeader}>
            <span className="section-badge">9 CORE BUSINESS AREAS</span>
            <h2 className="text-display-md mb-4 text-ink">빌딩토탈케어서비스</h2>
            <p className="text-body-strong text-ink-muted-80">
              서울특별시교육청 학교시설용역, 관공서, 바이오·업무 빌딩 등 다양한 시설의 환경을 쾌적하고 안전하게 유지합니다.
            </p>
          </div>

          <div className="grid-3">
            {businessAreas.map((area) => (
              <div key={area.id} className={`${styles.card} apple-shadow`}>
                <div className={styles.cardImageWrapper}>
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    className={`${styles.cardImage} object-cover`}
                    unoptimized
                  />
                </div>
                <div className={styles.cardContent}>
                  <h3 className="text-tagline text-ink text-center">{area.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.detailActionRow}>
            <Link href="/services" className="btn-pill-secondary">
              <span>세부 과업지시서(6대 핵심 분야) 보기</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Online Shopping Mall & Consultation Section */}
      <section className={`${styles.shoppingMallSection} bg-canvas`}>
        <div className="container-wide">
          <span className="section-badge">DOOREMALL &amp; CONSULTING</span>
          <h2 className="text-display-md mb-6 text-ink">온라인 쇼핑몰 및 맞춤 상담</h2>
          <p className="text-body-strong text-ink-muted-80">
            케이두레는 사회적기업 전용몰 두레몰과 맞춤형 건물관리 상담 창구를 함께 운영하고 있습니다.
            <br />
            물품 구매와 시설관리 위탁을 연계해 비용 절감과 사회적기업 우선구매·ESG 혜택을 동시에 확인해 보세요.
          </p>

          <div className={styles.buttonGroup}>
            <a
              href="http://www.dooremall.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-primary"
            >
              <span>두레몰 방문하기</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only"> (새 창 열림)</span>
            </a>
            <Link href="/inquiry" className="btn-pill-navy">
              <span>상담 요청하기</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link href="/inquiry#consult-chat" className="btn-pill-secondary">
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              <span>채팅방 빠른 안내</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
