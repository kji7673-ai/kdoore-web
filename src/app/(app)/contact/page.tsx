import Link from "next/link";
import {
  Phone,
  Printer,
  Mail,
  Clock,
  MapPin,
  ArrowRight,
  MessageSquareText,
  ExternalLink,
} from "lucide-react";

export const metadata = {
  title: "오시는 길 | K-Doore",
};

const contactItems = [
  {
    icon: Phone,
    iconBg: "bg-blue-100 text-blue-700",
    label: "대표전화",
    value: "02-2668-0311",
    href: "tel:02-2668-0311",
  },
  {
    icon: Printer,
    iconBg: "bg-slate-200 text-slate-700",
    label: "팩스",
    value: "02-3661-0311",
    href: null,
  },
  {
    icon: Mail,
    iconBg: "bg-indigo-100 text-indigo-700",
    label: "이메일",
    value: "kedure@hanmail.net",
    href: "mailto:kedure@hanmail.net",
  },
  {
    icon: Clock,
    iconBg: "bg-emerald-100 text-emerald-700",
    label: "운영시간",
    value: "AM 09:00 ~ PM 18:00\n(토·일·공휴일 휴무)",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <main className="bg-white text-apple-ink min-h-screen pt-16 overflow-x-clip">
      {/* ─── HERO (Deep Navy) ──────────────────────────────────── */}
      <section className="bg-[#0A2540] text-white py-24 md:py-28 px-6 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="section-badge-dark">CONTACT US</span>
          <h1 className="text-apple-display-lg md:text-apple-hero-display font-bold mb-5">
            오시는 길
          </h1>
          <p className="text-apple-lead-airy text-slate-200 max-w-xl mx-auto">
            케이두레 본사 방문 안내 및 전화·이메일·온라인 채팅 상담 채널을 확인하세요.
          </p>
        </div>
      </section>

      {/* ─── ONLINE CONSULTATION + CHAT BANNER ───────────────────── */}
      <section className="bg-apple-canvas-parchment py-12 px-6 border-b border-apple-hairline">
        <div className="container-default">
          <div className="rounded-2xl bg-white border border-apple-hairline p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="section-badge mb-2">ONLINE CONSULTATION</span>
              <h2 className="text-xl sm:text-2xl font-bold text-apple-ink mb-2">
                방문 전 채팅방 안내 및 온라인 견적 문의를 이용하실 수 있습니다
              </h2>
              <p className="text-sm sm:text-base text-apple-ink-muted-80">
                케이두레 상담 채팅 어시스턴트에서 서비스·정부지원 혜택을 미리 확인하고, 바로 상담을 접수해 보세요.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/inquiry#consult-chat"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#0A2540] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-slate-50 transition-colors"
              >
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                채팅방 빠른 안내
              </Link>
              <Link
                href="/inquiry"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0055CC] hover:bg-[#003D99] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                온라인 상담·견적 접수
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT INFO (White) ───────────────────────────── */}
      <section className="bg-white py-20 px-6">
        <div className="container-default">
          {/* Address hero */}
          <div className="text-center mb-14 p-8 sm:p-12 bg-apple-canvas-parchment rounded-2xl border border-apple-hairline">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-[#0055CC] flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold text-[#0055CC] tracking-wider uppercase mb-2">
              HEADQUARTERS ADDRESS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-apple-ink mb-2">
              서울특별시 강서구 강서로 468
            </h2>
            <p className="text-base text-apple-ink-muted-80 mb-7">
              7층 701호 (등촌동) · 지하철 9호선 등촌역 3번 출구 도보 5분
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://map.kakao.com/link/search/서울특별시 강서구 강서로 468"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary rounded-full"
              >
                카카오맵에서 보기
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://map.naver.com/p/search/서울특별시 강서구 강서로 468"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary rounded-full"
              >
                네이버 지도 보기
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-apple-canvas-parchment rounded-2xl p-7 border border-apple-divider-soft hover:shadow-md transition-shadow"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${item.iconBg}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-bold text-apple-ink-muted-48 tracking-wider uppercase mb-2">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="link-blue text-lg font-bold break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-base font-bold text-apple-ink whitespace-pre-line">
                      {item.value}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── MAP SECTION (Parchment) ────────────────────────── */}
      <section className="bg-apple-canvas-parchment py-20 px-6 border-t border-apple-hairline">
        <div className="container-default">
          <div className="text-center mb-10">
            <h2 className="text-title text-apple-ink mb-2">찾아오시는 길 지도</h2>
            <p className="text-body text-apple-ink-muted-80">
              서울특별시 강서구 강서로 468, 7층 701호 (지하철 9호선 등촌역 3번 출구 도보 5분)
            </p>
          </div>
          <div className="w-full rounded-2xl overflow-hidden shadow-lg border border-apple-hairline aspect-[16/9] md:aspect-[16/7] bg-gray-200">
            <iframe
              src="https://map.google.com/maps?q=%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C+%EA%B0%95%EC%84%9C%EA%B5%AC+%EA%B0%95%EC%84%9C%EB%A1%9C+468&output=embed&hl=ko&z=15"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="케이두레 본사 위치 지도"
            />
          </div>
        </div>
      </section>

      {/* ─── INQUIRY CTA (Deep Navy) ──────────────────────────────── */}
      <section className="bg-[#0A2540] text-white py-20 px-6 text-center">
        <div className="container-default">
          <span className="section-badge-dark">QUICK SUPPORT</span>
          <h2 className="text-display text-white mb-4">
            빠른 상담을 도와드립니다
          </h2>
          <p className="text-lead text-slate-300 mb-10 max-w-xl mx-auto">
            평일 오전 9시 ~ 오후 6시 유선 상담과 24시간 온라인 상담·채팅 안내를 이용하실 수 있습니다.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/inquiry"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-apple-primary hover:bg-apple-primary-focus px-8 py-3 text-base font-semibold text-white transition-colors"
            >
              온라인 상담·견적 요청
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:02-2668-0311"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 px-8 py-3 text-base font-semibold text-white transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              02-2668-0311 전화하기
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
