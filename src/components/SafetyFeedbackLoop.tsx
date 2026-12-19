import React from 'react';
import { AlertTriangle, Clock, Calendar, RefreshCcw, CalendarDays } from 'lucide-react';

export default function SafetyFeedbackLoop() {
  return (
    <div className="w-full flex flex-col items-center py-12">
      <div className="text-center mb-12">
        <h3 className="text-apple-display-md font-bold text-apple-ink mb-3 tracking-tight">360도 피드백 루프</h3>
        <p className="text-apple-body text-apple-ink-muted-80">위험사항 인지·발굴 및 先 조치 後 대표 직보 라인 구축</p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Visual 360 Loop Track (Large Desktop lg+ only so tablet 2x2 never overlaps) */}
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border-[24px] border-[#0f6a37]/5 z-0 pointer-events-none" />
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border-[2px] border-[#0f6a37]/20 border-dashed z-0 pointer-events-none motion-safe:animate-[spin_40s_linear_infinite]" />

        {/* Center Primary Action */}
        <div className="relative z-20 bg-[#0A2540] border-4 border-[#F48C26] ring-4 ring-white text-white p-8 rounded-full aspect-square w-56 sm:w-64 flex flex-col items-center justify-center text-center shadow-[0_8px_30px_rgba(10,37,64,0.28)] mb-10 lg:mb-0 lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
          <AlertTriangle className="w-8 h-8 mb-3 text-[#F48C26]" aria-hidden="true" />
          <h4 className="text-xl font-bold leading-tight">
            작업중지권<br />적극 활용 보장
          </h4>
        </div>

        {/* Clean 2x2 Grid on < lg, Circular Perimeter on lg+ */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-x-[360px] lg:gap-y-32 relative z-10">
          {/* Daily / Weekly */}
          <div className="bg-white p-6 rounded-apple-lg shadow-sm border border-apple-divider-soft flex flex-col items-center text-center group hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all">
            <div className="w-10 h-10 bg-[#0f6a37]/10 rounded-full flex items-center justify-center mb-4 text-[#0f6a37]">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-bold text-[#0f6a37] mb-2">Daily / Weekly</h4>
            <p className="text-sm text-apple-ink-muted-80">
              일일 TBM 및 본사 부장급<br />야간조 합동근무 정례화
            </p>
          </div>

          {/* Monthly */}
          <div className="bg-white p-6 rounded-apple-lg shadow-sm border border-apple-divider-soft flex flex-col items-center text-center group hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all lg:mt-16">
            <div className="w-10 h-10 bg-[#0f6a37]/10 rounded-full flex items-center justify-center mb-4 text-[#0f6a37]">
              <CalendarDays className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-bold text-[#0f6a37] mb-2">Monthly</h4>
            <p className="text-sm text-apple-ink-muted-80">
              안전교육<br />(소장주관)
            </p>
          </div>

          {/* Quarterly / Bi-annual */}
          <div className="bg-white p-6 rounded-apple-lg shadow-sm border border-apple-divider-soft flex flex-col items-center text-center group hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all">
            <div className="w-10 h-10 bg-[#0f6a37]/10 rounded-full flex items-center justify-center mb-4 text-[#0f6a37]">
              <RefreshCcw className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-bold text-[#0f6a37] mb-2">Quarterly / Bi-annual</h4>
            <p className="text-sm text-apple-ink-muted-80">
              간담회(본사 부장)<br />세미나(본부장)
            </p>
          </div>

          {/* Annual */}
          <div className="bg-white p-6 rounded-apple-lg shadow-sm border border-apple-divider-soft flex flex-col items-center text-center group hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all lg:-mt-16">
            <div className="w-10 h-10 bg-[#0f6a37]/10 rounded-full flex items-center justify-center mb-4 text-[#0f6a37]">
              <Calendar className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-lg font-bold text-[#0f6a37] mb-2">Annual</h4>
            <p className="text-sm text-apple-ink-muted-80">
              사고예방 결의대회<br />(책임대표 주관)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
