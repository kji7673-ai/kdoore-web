"use client";

import Tilt from "react-parallax-tilt";
import React from "react";
import { useReducedMotion } from "framer-motion";

export default function TiltWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = Boolean(prefersReducedMotion);

  return (
    <Tilt
      tiltEnable={!reduced}
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      glareEnable={!reduced}
      glareMaxOpacity={0.15}
      glareColor="#ffffff"
      glarePosition="all"
      transitionSpeed={1000}
      scale={reduced ? 1 : 1.02}
      className={className}
      style={reduced ? undefined : { transformStyle: "preserve-3d" }}
    >
      {children}
    </Tilt>
  );
}
