"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/data/verified-profile";

interface AnimatedStatProps {
  value: number;
  displayEn: string;
  displayAr: string;
  locale: Locale;
}

export function AnimatedStat({ value, displayEn, displayAr, locale }: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [current, setCurrent] = useState<number>(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }

    let rafId = 0;
    let started = false;

    const runAnimation = () => {
      if (started) return;
      started = true;
      let frame = 0;
      const totalFrames = 28;
      const tick = () => {
        frame += 1;
        const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
        const next = Math.max(1, Math.round(value * progress));
        setCurrent(next);
        if (frame < totalFrames) {
          rafId = requestAnimationFrame(tick);
        } else {
          setCurrent(value);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value]);

  const finalLabel = locale === "ar" ? displayAr : displayEn;
  const formatted =
    current >= value
      ? finalLabel
      : locale === "ar"
        ? displayAr.replace(String(value), String(current))
        : displayEn.replace(String(value), String(current));

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
    </span>
  );
}
