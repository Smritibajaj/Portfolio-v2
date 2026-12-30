"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { springTilt } from "@/lib/motion";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springTilt);
  const springY = useSpring(y, springTilt);

  const styles =
    variant === "primary"
      ? "bg-cyan-200 text-slate-950 hover:bg-white"
      : "border border-white/15 bg-white/[0.03] text-white hover:border-cyan-200/40 hover:bg-white/[0.06]";

  return (
    <motion.a
      ref={ref}
      href={href}
      style={reduced ? undefined : { x: springX, y: springY }}
      onMouseMove={(event) => {
        if (reduced || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.16);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition-colors ${styles}`}
    >
      {children}
    </motion.a>
  );
}
