'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import {
  ArrowDown,
  Clock,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Printer,
} from 'lucide-react';
import KdooreConsultChat from '@/components/KdooreConsultChat';
import InquiryForm, { type InquiryPrefill } from '@/components/InquiryForm';

export default function InquiryPage() {
  const [prefill, setPrefill] = useState<InquiryPrefill | null>(null);
  const [prefillVersion, setPrefillVersion] = useState(0);

  const scrollToSection = useCallback((sectionId: string) => {
    if (typeof window === 'undefined') return;
    const target = document.getElementById(sectionId);
    if (target) {
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const handleHandoffToInquiry = useCallback(
    (suggested: InquiryPrefill) => {
      setPrefill(suggested);
      setPrefillVersion((prev) => prev + 1);
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', '#inquiry-form');
      }
      scrollToSection('inquiry-form');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#F7F9FC] pb-16 text-[#1A202C]">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A2540] via-[#102E4F] to-[#1A365D] pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,85,204,0.28),transparent_55%)]"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#BFDBFE]">
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K-DOORE CONSULTATION HUB</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            케이두레 맞춤 상담 &amp; 온라인 문의
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            건물종합관리(FM)·경비보안·환경미화·소독방역·저수조 청소·사회적기업 우선구매
            감면·두레몰 납품까지 채팅 안내로 먼저 확인하고 온라인으로 바로 접수하세요.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#consult-chat"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('consult-chat');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0055CC] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#003D99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>채팅방에서 먼저 안내받기</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#inquiry-form"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('inquiry-form');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>바로 상담 접수 작성</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Stack */}
      <div className="mx-auto mt-10 max-w-5xl space-y-10 px-4 sm:mt-12 sm:space-y-12 sm:px-6">
        {/* 1. Consultation Chat Assistant */}
        <div id="consult-chat" className="scroll-mt-24">
          <KdooreConsultChat onHandoffToInquiry={handleHandoffToInquiry} />
        </div>

        {/* 2. Online Inquiry Form (POST /api/inquiries) */}
        <div id="inquiry-form" className="scroll-mt-24">
          <InquiryForm prefill={prefill} prefillVersion={prefillVersion} />
        </div>

        {/* 3. Direct Contact Quick Card */}
        <section
          aria-labelledby="direct-contact-heading"
          className="rounded-2xl border border-[#d0dae8] bg-white p-6 shadow-[0_8px_30px_rgba(10,37,64,0.05)] sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0055CC]">
                DIRECT CONTACT
              </p>
              <h2
                id="direct-contact-heading"
                className="mt-1 text-xl font-bold text-[#0A2540] sm:text-2xl"
              >
                직접 연락 · 본사 방문 안내
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#CBD5E0] bg-[#F8F9FA] px-4 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:border-[#0055CC] hover:text-[#0055CC]"
            >
              오시는 길 상세 지도 보기 →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4A5568]">
                <Phone className="h-4 w-4 text-[#0055CC]" aria-hidden="true" />
                <span>대표전화</span>
              </div>
              <a
                href="tel:02-2668-0311"
                className="mt-1 inline-flex min-h-[44px] items-center text-base font-bold text-[#0055CC] hover:underline"
              >
                02-2668-0311
              </a>
              <p className="mt-1 flex items-center gap-1 text-xs text-[#4A5568]">
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>팩스 02-3661-0311</span>
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4A5568]">
                <Mail className="h-4 w-4 text-[#0055CC]" aria-hidden="true" />
                <span>이메일</span>
              </div>
              <a
                href="mailto:kedure@hanmail.net"
                className="mt-1 inline-flex min-h-[44px] items-center break-all text-base font-bold text-[#0055CC] hover:underline"
              >
                kedure@hanmail.net
              </a>
              <p className="mt-1 text-xs text-[#4A5568]">견적서 · 제안 요청 접수</p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4A5568]">
                <Clock className="h-4 w-4 text-[#0055CC]" aria-hidden="true" />
                <span>운영시간</span>
              </div>
              <p className="mt-2 text-sm font-bold text-[#0A2540]">
                평일 09:00 ~ 18:00
              </p>
              <p className="mt-1 text-xs text-[#4A5568]">토·일·공휴일 휴무</p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4A5568]">
                <MapPin className="h-4 w-4 text-[#0055CC]" aria-hidden="true" />
                <span>본사 위치</span>
              </div>
              <p className="mt-2 text-sm font-bold leading-snug text-[#0A2540]">
                서울특별시 강서구 강서로 468, 7층 701호
              </p>
              <p className="mt-1 text-xs text-[#4A5568]">
                등촌동 (9호선 등촌역 3번 출구 도보 5분)
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
