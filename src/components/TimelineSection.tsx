"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

const fallbackTimelineData = [
  {
    year: "2014",
    title: "설립 및 기반 조성",
    events: ["케이두레 설립", "건물관리업 등록"],
  },
  {
    year: "2015",
    title: "사업 인프라 확대",
    events: ["콜센터업 등록"],
  },
  {
    year: "2016",
    title: "서비스 다각화",
    events: ["시설경비업 허가", "점보롤휴지제조업 등록"],
  },
  {
    year: "2017",
    title: "도약의 발판",
    events: ["건물위생관리업 등록", "강서구 사옥 이전"],
  },
  {
    year: "2018",
    title: "공공 및 사회적 기여",
    events: ["사회적 기업 인증", "서울교육청 용역 수주"],
  },
  {
    year: "2019",
    title: "사업 영역 확장",
    events: ["공공주택관리업 허가", "근로자파견업 허가", "증미지점/경기지점 설치"],
  },
  {
    year: "2020",
    title: "가치 입증",
    events: ["일자리창출 유공 대통령 표창 수상", "사회적가치 측정 우수기업 선정", "관공서 용역 다수 수주"],
  },
  {
    year: "2021",
    title: "대형 프로젝트 수주",
    events: ["에스원 협력사 등록", "삼성바이오로직스 개발동 미화용역 수주"],
  },
  {
    year: "2022",
    title: "우수 고용 입증",
    events: ["제대군인 고용 우수기업 선정"],
  },
  {
    year: "2023",
    title: "지속 가능한 성장",
    events: ["삼성바이오로직스 주차타워 미화용역 수주"],
  },
];

export interface TimelineEntry {
  year?: string | null;
  title?: string | null;
  events?: Array<{ event?: string | null }> | null;
}

interface TimelineSectionProps {
  timelineData?: TimelineEntry[] | null;
}

export default function TimelineSection({ timelineData: cmsTimeline }: TimelineSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  const finalData =
    cmsTimeline && cmsTimeline.length > 0
      ? cmsTimeline.map((item) => ({
          year: item.year ?? "",
          title: item.title ?? "",
          events: item.events?.map((e) => e.event ?? "").filter(Boolean) || [],
        }))
      : fallbackTimelineData;

  const isStatic = Boolean(shouldReduceMotion) || isPaused;
  const marqueeData = isStatic ? finalData : [...finalData, ...finalData];

  const renderCard = (
    item: { year: string; title: string; events: string[] },
    index: number,
    isCloned: boolean
  ) => (
    <div
      key={index}
      aria-hidden={isCloned ? true : undefined}
      className="relative w-[300px] sm:w-[340px] md:w-[400px] shrink-0 group flex flex-col justify-start py-4"
    >
      <div className="mb-5">
        <span className="text-[64px] md:text-[88px] font-bold text-white/50 tracking-tighter group-hover:text-white/75 transition-colors duration-500 leading-none tabular-nums">
          {item.year}
        </span>
      </div>

      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-7 sm:p-8 rounded-2xl hover:bg-white/10 transition-colors duration-500 flex-1">
        <h3 className="text-xl md:text-2xl text-white font-bold mb-5">{item.title}</h3>
        <ul className="space-y-3">
          {item.events.map((event, eventIdx) => (
            <li key={eventIdx} className="flex items-start text-apple-body-muted text-[15px] md:text-[16px]">
              <span className="text-apple-primary-on-dark mr-3 mt-0.5 font-bold" aria-hidden="true">
                ―
              </span>
              <span className="leading-relaxed">{event}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <section className="relative py-20 md:py-28 bg-apple-surface-tile-1 overflow-hidden flex flex-col justify-center gap-12">
      {/* 거대 타이포그래피 배경 (고정) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03]">
        <span aria-hidden="true" className="text-[25vw] font-bold text-white whitespace-nowrap tracking-tighter select-none">
          HISTORY
        </span>
      </div>

      {/* 상단 타이틀 + 자동 스크롤 제어 (WCAG 2.2.2) */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-6xl flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <span className="section-badge-dark">K-DOORE HISTORY</span>
          <h2 className="text-apple-display-lg font-bold text-white mb-2">끊임없는 성장의 발자취</h2>
          <p className="text-apple-lead-airy text-apple-body-muted">케이두레가 걸어온 혁신과 상생의 기록</p>
        </div>

        {!shouldReduceMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="btn-pill-outline-dark self-start sm:self-auto shrink-0 focus-visible:outline-[#63B3ED]"
          >
            {isPaused ? (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>연혁 자동 스크롤 재생</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>연혁 자동 스크롤 일시정지</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* 가로 스크롤 영역 (Marquee / 정적 가로 스크롤) */}
      <div className="relative z-10 w-full">
        {isStatic ? (
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-8 md:gap-12 w-max px-6 md:px-16">
              {finalData.map((item, index) => renderCard(item, index, false))}
            </div>
          </div>
        ) : (
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              ease: "linear",
              duration: 40,
              repeat: Infinity,
            }}
            className="flex gap-10 md:gap-14 w-max pl-6 md:pl-16"
          >
            {marqueeData.map((item, index) =>
              renderCard(item, index, index >= finalData.length)
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
