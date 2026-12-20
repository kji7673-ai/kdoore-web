"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Key, Phone, Mail } from "lucide-react";

interface FooterLink {
  href: string;
  label: string;
  external?: boolean;
}

const footerLinks: FooterLink[] = [
  { href: "/about", label: "회사 소개" },
  { href: "/services", label: "사업분야 안내" },
  { href: "/gov-support", label: "정부지원·우선구매" },
  { href: "/news", label: "사업소식" },
  { href: "/news?tab=industry", label: "오늘의 업계 동향" },
  { href: "/inquiry", label: "상담 문의" },
  { href: "/contact", label: "오시는 길" },
];

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="bg-apple-canvas-parchment border-t border-apple-hairline">
      <div className="mx-auto max-w-[1060px] px-6 py-12">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {/* Brand column */}
          <div>
            <h2 className="text-[17px] font-bold text-apple-ink mb-2 tracking-[-0.01em]">
              주식회사 케이두레
            </h2>
            <p className="text-[13px] text-apple-ink font-medium mb-3 leading-normal">
              공공기관·학교·기업시설의 운영 안정성을 높이는 종합 시설관리 전문기업
            </p>
            <p className="text-xs text-[#4A5568] leading-[1.6] mb-2">
              서울특별시 강서구 강서로 468, 7층 701호 (등촌동)
            </p>
            <p className="text-xs text-[#4A5568] leading-[1.6]">
              평일 AM 09:00 ~ PM 18:00 (토·공휴일 휴무)
            </p>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-[13px] font-semibold text-apple-ink mb-2 tracking-[-0.01em]">
              연락처
            </h3>
            <ul className="list-none p-0 m-0 space-y-0.5">
              <li>
                <a
                  href="tel:02-2668-0311"
                  className="link-blue inline-flex min-h-[44px] items-center gap-1.5 text-[13px]"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  02-2668-0311
                </a>
              </li>
              <li>
                <span className="inline-flex min-h-[32px] items-center text-xs text-[#4A5568]">
                  팩스: 02-3661-0311
                </span>
              </li>
              <li>
                <a
                  href="mailto:kedure@hanmail.net"
                  className="link-blue inline-flex min-h-[44px] items-center gap-1.5 text-[13px]"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  kedure@hanmail.net
                </a>
              </li>
            </ul>
          </div>

          {/* Links column */}
          <div>
            <h3 className="text-[13px] font-semibold text-apple-ink mb-2 tracking-[-0.01em]">
              바로가기
            </h3>
            <ul className="list-none p-0 m-0">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="link-blue inline-flex min-h-[44px] items-center text-[13px]"
                  >
                    {link.label}
                    {link.external && <span className="sr-only"> (새 창 열림)</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info column */}
          <div>
            <h3 className="text-[13px] font-semibold text-apple-ink mb-2 tracking-[-0.01em]">
              사업자 정보
            </h3>
            <p className="text-xs text-[#4A5568] leading-[1.8]">
              사업자등록번호: 107-88-37994
              <br />
              대표이사: 안언숙
            </p>
            <button
              type="button"
              onClick={() =>
                window.open(
                  "http://www.ftc.go.kr/info/bizinfo/communicationViewPopup.jsp?wrkr_no=107-88-37994",
                  "onpopup",
                  "width=750,height=700,scrollbars=yes,noopener,noreferrer"
                )
              }
              className="link-blue inline-flex min-h-[44px] items-center text-xs bg-transparent border-0 cursor-pointer px-0 mt-1"
            >
              사업자정보 확인 →
              <span className="sr-only"> (새 창 열림)</span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-apple-hairline pt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#4A5568]">
            Copyright © {new Date().getFullYear()} 주식회사 케이두레. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#4A5568]">이메일무단수집거부</span>
            <button
              type="button"
              onClick={() => router.push("/admin")}
              title="Admin Portal"
              aria-label="Admin Portal 열기"
              className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-transparent border-0 cursor-pointer text-[#4A5568] hover:text-[#0055CC] transition-colors"
            >
              <Key className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
