"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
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
  const drawerRef = useRef<HTMLDialogElement>(null);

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
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleDesktopResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };
    mq.addEventListener("change", handleDesktopResize);
    return () => mq.removeEventListener("change", handleDesktopResize);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (mobileMenuOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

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
        className={`fixed top-0 left-0 right-0 w-full z-50 h-16 transition-colors duration-200 ${
          isLight ? "nav-frosted-light" : "nav-frosted"
        }`}
      >
        <div className="container-wide flex justify-between items-center h-full gap-3">
          {/* Brand */}
          <Link
            href="/"
            aria-label="케이두레 홈으로 이동"
            className={`inline-flex min-h-[44px] items-center shrink-0 no-underline rounded-lg ${
              !isLight ? "focus-visible:outline-[#63B3ED]" : ""
            }`}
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
                  className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap px-3 py-2 rounded-lg text-[14px] transition-colors ${
                    !isLight ? "focus-visible:outline-[#63B3ED]" : ""
                  } ${
                    active
                      ? isLight
                        ? "font-semibold text-[#003087] bg-[#eef3fc]"
                        : "font-semibold text-white bg-white/15"
                      : isLight
                        ? "font-medium text-[#334155] hover:text-[#003087] hover:bg-[#eef3fc]/70"
                        : "font-medium text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1.5 h-[2px] rounded-full ${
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
              className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-3.5 py-2 rounded-lg text-[13px] font-semibold border transition-colors ${
                isLight
                  ? "border-[#003087]/30 text-[#003087] hover:bg-[#eef3fc]"
                  : "border-white/30 text-white hover:bg-white/10 focus-visible:outline-[#63B3ED]"
              }`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              02-2668-0311
            </a>
            <Link
              href="/inquiry"
              aria-current={pathname === "/inquiry" ? "page" : undefined}
              className={`btn-primary whitespace-nowrap min-h-[44px] px-[18px] py-2 text-[13px] ${
                !isLight ? "focus-visible:outline-[#63B3ED]" : ""
              }`}
            >
              상담 문의
            </Link>
          </div>

          {/* Mobile & Tablet Toggle (< lg) */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/inquiry"
              aria-current={pathname === "/inquiry" ? "page" : undefined}
              className={`btn-primary whitespace-nowrap min-h-[44px] px-4 py-2 text-[13px] ${
                !isLight ? "focus-visible:outline-[#63B3ED]" : ""
              }`}
            >
              상담 문의
            </Link>
            <button
              type="button"
              className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-lg transition-colors cursor-pointer ${
                isLight
                  ? "text-[#003087] hover:bg-[#eef3fc]"
                  : "text-white hover:bg-white/10 focus-visible:outline-[#63B3ED]"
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

      {/* Mobile & Tablet Native Modal Drawer (< lg) */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="모바일 내비게이션"
        data-lenis-prevent
        onCancel={() => setMobileMenuOpen(false)}
        onClose={() => setMobileMenuOpen(false)}
        onClick={(event) => {
          if (event.target === drawerRef.current) {
            closeMenu();
          }
        }}
        className="fixed inset-y-0 right-0 ml-auto mr-0 my-0 h-dvh max-h-none w-full max-w-sm border-0 p-0 bg-white shadow-2xl backdrop:bg-black/45 backdrop:backdrop-blur-xs lg:hidden"
      >
        <div className="flex h-full flex-col overflow-y-auto bg-white">
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-3 shrink-0">
            <Link
              href="/"
              onClick={closeMenu}
              aria-label="케이두레 홈으로 이동"
              className="inline-flex min-h-[44px] items-center no-underline rounded-lg"
            >
              <Logo isLight={true} className="h-8 w-auto" />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="메뉴 닫기"
              className="inline-flex min-w-[44px] min-h-[44px] w-11 h-11 items-center justify-center rounded-lg text-[#003087] hover:bg-[#eef3fc] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Navigation */}
          <div className="px-6 py-4 flex-1">
            <ul className="divide-y divide-slate-100 list-none p-0 m-0">
              {navLinks.map((link) => {
                const active = isLinkActive(link);
                return (
                  <li key={link.href} className="py-1">
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[44px] items-center justify-between py-3 px-2.5 text-[17px] rounded-lg transition-colors ${
                        active
                          ? "font-bold text-[#003087] bg-[#eef3fc]"
                          : "font-semibold text-[#1D1D1F] hover:bg-slate-50"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className={`w-5 h-5 ${active ? "text-[#0055cc]" : "text-slate-500"}`}
                        aria-hidden="true"
                      />
                    </Link>
                    {link.href === "/services" && (
                      <Link
                        href="/business"
                        onClick={closeMenu}
                        aria-current={pathname === "/business" ? "page" : undefined}
                        className={`mt-1 flex min-h-[44px] items-center justify-between pl-6 pr-2.5 py-2.5 text-[14px] rounded-lg transition-colors ${
                          pathname === "/business"
                            ? "font-bold text-[#003087] bg-[#eef3fc]"
                            : "font-medium text-[#4A5568] hover:text-[#003087] hover:bg-slate-50"
                        }`}
                      >
                        <span>9대 사업분야 한눈에 보기</span>
                        <ChevronRight
                          className={`w-4 h-4 ${
                            pathname === "/business" ? "text-[#0055cc]" : "text-slate-500"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col gap-3">
              <a
                href="tel:02-2668-0311"
                className="btn-pill-secondary w-full justify-center"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                02-2668-0311 전화 상담
              </a>
              <Link
                href="/inquiry"
                onClick={closeMenu}
                aria-current={pathname === "/inquiry" ? "page" : undefined}
                className="btn-pill-primary w-full justify-center"
              >
                온라인 상담·견적 문의
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
