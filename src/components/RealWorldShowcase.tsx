import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function RealWorldShowcase() {
  return (
    <section className="relative w-full min-h-[540px] py-24 flex items-center justify-center bg-apple-surface-black overflow-hidden my-16 md:my-24">
      {/* Background Image with subtle hover zoom (no bg-fixed to avoid scroll/paint jank) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat motion-safe:scale-105 motion-safe:transition-transform motion-safe:duration-[10000ms] motion-safe:hover:scale-100"
        style={{ backgroundImage: "url('/images/realworld_bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-slate-950/65" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        <span className="section-badge-dark">QUALITY &amp; SAFETY STANDARD</span>
        <h2 className="text-[32px] md:text-apple-display-lg font-bold text-white mb-5 tracking-tight drop-shadow-lg">
          타협 없는 기준.
        </h2>
        <p className="text-[16px] md:text-apple-lead text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
          국제 ISO 인증이 증명하는 케이두레만의 완벽한 품질 관리. <br className="hidden md:block" />
          보이지 않는 곳의 먼지 하나까지 국제 표준의 잣대로 통제하며 현장의 안전과 위생을 책임집니다.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/about"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-apple-primary hover:bg-apple-primary-focus text-white px-6 py-3 rounded-full text-[15px] font-semibold transition-all duration-300 shadow-lg"
          >
            품질 관리 시스템 보기 <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/inquiry"
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 text-white hover:bg-white/15 border border-white/30 px-5 py-3 rounded-full text-[15px] font-semibold transition-all duration-300"
          >
            상담 문의하기 <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
