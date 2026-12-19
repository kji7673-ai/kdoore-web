"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface HeroCounterItemProps {
  value: number;
  suffix?: string;
  title: string;
  desc: string;
  duration?: number;
}

export default function HeroCounterItem({ value, suffix = "", title, desc }: HeroCounterItemProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 150,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(value);
      }
      return;
    }
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(Math.floor(latest));
      }
    });
  }, [springValue, prefersReducedMotion]);

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center transition-transform motion-safe:hover:-translate-y-1 duration-300">
      <div className="flex items-baseline mb-3 text-apple-primary">
        <span ref={ref} className="text-[48px] md:text-[56px] font-bold tracking-tighter font-sans tabular-nums leading-none text-apple-ink">
          0
        </span>
        <span className="text-2xl md:text-3xl font-bold ml-1 text-apple-primary">{suffix}</span>
      </div>
      <p className="text-[17px] font-bold text-apple-ink mb-1">{title}</p>
      <p className="text-[14px] text-apple-ink-muted-80 leading-snug">{desc}</p>
    </div>
  );
}
