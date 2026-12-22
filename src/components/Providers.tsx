"use client";

import { MotionConfig } from "motion/react";
import { EvrenGecisi } from "./EvrenGecisi";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <EvrenGecisi>{children}</EvrenGecisi>
    </MotionConfig>
  );
}
