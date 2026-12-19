"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export interface PartnerLogoItem {
  name: string;
  logoUrl: string;
}

interface PartnerMarqueeProps {
  partners: PartnerLogoItem[];
}

export default function PartnerMarquee({ partners }: PartnerMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);

  const isReduced = Boolean(prefersReducedMotion);
  const isPaused = userPaused !== null ? userPaused : isReduced;

  return (
    <div className="mb-14">
      <div className="container mx-auto mb-4 flex justify-center px-6 sm:justify-end">
        <button
          type="button"
          onClick={() => setUserPaused(!isPaused)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-apple-hairline bg-white px-4 py-2 text-xs font-semibold text-apple-ink shadow-xs transition-colors hover:border-apple-primary hover:text-apple-primary"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>자동 스크롤 재생</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>자동 스크롤 일시정지</span>
            </>
          )}
        </button>
      </div>

      <div
        className={`relative w-full max-w-[100vw] ${
          isPaused ? "overflow-x-auto px-6 pb-2" : "overflow-hidden"
        }`}
      >
        <div
          className={`flex w-max items-center gap-8 ${
            isPaused ? "animate-marquee-paused" : "animate-marquee"
          }`}
        >
          <div className="flex shrink-0 items-center gap-8">
            {partners.map((partner, idx) => (
              <div
                key={`primary-${idx}`}
                className="flex w-56 flex-shrink-0 flex-col items-center justify-center rounded-apple-lg border border-apple-hairline bg-white py-8 shadow-sm md:w-72"
              >
                <div className="relative mb-2 h-20 w-40 md:h-28 md:w-56">
                  <Image
                    src={partner.logoUrl}
                    alt={partner.name}
                    fill
                    loading="eager"
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <span className="text-[14px] font-bold tracking-wide text-apple-ink-muted-80 md:text-[16px]">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>

          {[1, 2].map((cloneSet) => (
            <div
              key={`clone-set-${cloneSet}`}
              aria-hidden="true"
              className="flex shrink-0 items-center gap-8"
            >
              {partners.map((partner, idx) => (
                <div
                  key={`clone-${cloneSet}-${idx}`}
                  className="flex w-56 flex-shrink-0 flex-col items-center justify-center rounded-apple-lg border border-apple-hairline bg-white py-8 shadow-sm md:w-72"
                >
                  <div className="relative mb-2 h-20 w-40 md:h-28 md:w-56">
                    <Image
                      src={partner.logoUrl}
                      alt=""
                      fill
                      loading="eager"
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                  <span className="text-[14px] font-bold tracking-wide text-apple-ink-muted-80 md:text-[16px]">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
