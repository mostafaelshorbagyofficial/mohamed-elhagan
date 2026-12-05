import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowLeft } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = getDictionary(locale);
  const isRtl = locale === "ar";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] bg-[#171717] text-white flex flex-col justify-between overflow-hidden pt-[calc(5.25rem+env(safe-area-inset-top,0px))] pb-7 sm:pb-10"
    >
      {/* Subtle radial editorial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(180,154,120,0.13),transparent_60%)]"
      />

      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 my-auto py-6 sm:py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <p
              className="animate-hero-up text-[11px] sm:text-[13px] uppercase tracking-[0.2em] text-[#B49A78] font-medium mb-4 sm:mb-6"
              style={{ animationDelay: "40ms" }}
            >
              {t.hero.eyebrow}
            </p>

            <div className="animate-hero-up" style={{ animationDelay: "100ms" }}>
              <span className="block text-xs sm:text-base uppercase tracking-[0.26em] text-white/60 mb-2.5 sm:mb-3">
                {t.hero.name}
              </span>
              <h1 className="font-editorial text-[2.25rem] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-medium leading-[1.08] tracking-tight text-white">
                {t.hero.headline}
              </h1>
            </div>

            <p
              className="animate-hero-up mt-5 sm:mt-7 text-[15px] sm:text-lg lg:text-xl text-white/75 max-w-2xl leading-relaxed"
              style={{ animationDelay: "170ms" }}
            >
              {t.hero.subcopy}
            </p>

            <div
              className="animate-hero-up mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
              style={{ animationDelay: "230ms" }}
            >
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] rounded-[12px] bg-[#F7F5F0] text-[#171717] hover:bg-[#B49A78] hover:text-[#171717] px-7 py-3 text-xs sm:text-sm uppercase tracking-[0.16em] font-medium transition-all duration-200 active:scale-[0.985]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <DirectionalArrow className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] rounded-[12px] border border-white/25 text-white hover:border-[#B49A78] hover:text-[#B49A78] px-7 py-3 text-xs sm:text-sm uppercase tracking-[0.16em] font-medium transition-all duration-200 active:scale-[0.985]"
              >
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>
          </div>

          {/* Real Portrait Composition */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              className="animate-hero-scale relative w-full max-w-[270px] sm:max-w-[400px] lg:max-w-[460px]"
              style={{ animationDelay: "120ms" }}
            >
              {/* Subtle champagne architectural frame offset */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-[20px] border border-[#B49A78]/25 pointer-events-none"
              />
              <div className="relative aspect-square overflow-hidden rounded-[16px] bg-black ring-1 ring-white/10">
                <Image
                  src="/assets/portraits/mohamed-elhagan-hero.jpg"
                  alt={
                    isRtl
                      ? "البورتريه الرسمي لمحمد الهجان — مدير إبداعي ومنتج وإعلامي"
                      : "Official portrait of Mohamed Elhagan — Creative Director, Producer & Media Personality"
                  }
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 640px) 270px, (max-width: 1024px) 400px, 460px"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#171717] via-[#171717]/25 to-transparent"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/55">
                <span>{t.hero.locationTag}</span>
                <span className="text-[#B49A78]">PRO MEDIA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calm Bottom Scroll Cue (no distracting bounce) */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/45">
          01 — {t.hero.name}
        </span>
        <a
          href="#about"
          className="group inline-flex items-center gap-2 min-h-[40px] text-[11px] uppercase tracking-[0.2em] text-white/65 hover:text-[#B49A78] transition-colors duration-200"
        >
          <span>{t.hero.scrollLabel}</span>
          <ArrowDown
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
