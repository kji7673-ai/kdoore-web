"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { Menu, X, Phone, ChevronRight } from "lucide-react";
import Logo from "@/components/Logo";

const navLinks = [
  { href: "/about", label: "회사소개" },
  { href: "/services", label: "사업분야", matchPaths: ["/services", "/business"] },
  { href: "/gov-support", label: "정부지원" },
  { href: "/news", label: "사업소식" },
  { href: "/prcenter", label: "홍보센터", matchPaths: ["/prcenter", "/pr-center"] },
  { href: "/dooremall", label: "두레몰" },
  { href: "/contact", label: "오시는 길" },
];

export default function TopNavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen, closeMenu]);

  const isLight = scrolled || mobileMenuOpen || pathname !== "/";

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (!pathname) return false;
    const targets = link.matchPaths ?? [link.href];
    return targets.some((target) =>
      target === "/" ? pathname === "/" : pathname === target || pathname.startsWith(`${target}/`)
    );
  };

  return (
    <header>
      <nav
        aria-label="주요 메뉴"
        className={isLight ? "nav-frosted-light" : "nav-frosted"}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 50,
          transition: "background-color 0.25s ease, border-color 0.25s ease",
          height: "64px",
        }}
      >
        <div
          className="container-wide"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: "100%",
            gap: "12px",
          }}
        >
          {/* Brand */}
          <Link
            href="/"
            aria-label="케이두레 홈으로 이동"
            style={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              textDecoration: "none",
            }}
          >
            <Logo isLight={isLight} className="h-9 w-auto" />
          </Link>

          {/* Desktop Nav (lg+) */}
          <div className="hidden lg:flex items-center gap-1 min-w-0">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap px-3 py-2 rounded-lg text-[14px] transition-colors ${
                    active
                      ? isLight
                        ? "font-semibold text-[#003087] bg-[#eef3fc]"
                        : "font-semibold text-white bg-white/15"
                      : isLight
                        ? "font-medium text-[#334155] hover:text-[#003087] hover:bg-[#eef3fc]/70"
                        : "font-medium text-white/85 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1 h-[2px] rounded-full ${
                        isLight ? "bg-[#0055cc]" : "bg-[#63B3ED]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href="tel:02-2668-0311"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 rounded-lg text-[13px] font-semibold border transition-colors ${
                isLight
                  ? "border-[#003087]/30 text-[#003087] hover:bg-[#eef3fc]"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              02-2668-0311
            </a>
            <Link
              href="/inquiry"
              aria-current={pathname === "/inquiry" ? "page" : undefined}
              className="btn-primary whitespace-nowrap"
              style={{ padding: "9px 18px", fontSize: "13px" }}
            >
              상담 문의
            </Link>
          </div>

          {/* Mobile & Tablet Toggle (< lg) */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/inquiry"
              className="btn-primary whitespace-nowrap"
              style={{ padding: "7px 14px", fontSize: "12px" }}
            >
              상담 문의
            </Link>
            <button
              type="button"
              className={`inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors cursor-pointer ${
                isLight
                  ? "text-[#003087] hover:bg-[#eef3fc]"
                  : "text-white hover:bg-white/10"
              }`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="모바일 내비게이션"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={closeMenu}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div
            id="mobile-nav-drawer"
            className="fixed top-[64px] right-0 bottom-0 w-full max-w-sm bg-white shadow-2xl border-l border-slate-200 flex flex-col overflow-y-auto"
          >
            <div className="px-6 py-4 flex-1">
              <ul className="divide-y divide-slate-100">
                {navLinks.map((link) => {
                  const active = isLinkActive(link);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-4 px-2 text-[17px] rounded-lg transition-colors ${
                          active
                            ? "font-bold text-[#003087] bg-[#eef3fc]"
                            : "font-semibold text-[#0d1117] hover:bg-slate-50"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronRight
                          className={`w-5 h-5 ${active ? "text-[#0055cc]" : "text-slate-400"}`}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href="tel:02-2668-0311"
                  className="btn-secondary w-full justify-center"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  02-2668-0311 전화 상담
                </a>
                <Link
                  href="/inquiry"
                  onClick={closeMenu}
                  className="btn-primary w-full justify-center"
                >
                  온라인 상담·견적 문의
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
