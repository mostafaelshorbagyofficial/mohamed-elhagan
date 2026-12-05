import Image from "next/image";
import type { Locale } from "@/data/verified-profile";
import { VERIFIED_ROLES } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";
import { Reveal } from "@/components/Reveal";

interface AboutSectionProps {
  locale: Locale;
}

export function AboutSection({ locale }: AboutSectionProps) {
  const t = getDictionary(locale);

  return (
    <section id="about" className="bg-[#F7F5F0] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Editorial Monochrome Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full max-w-[440px] mx-auto lg:mx-0 overflow-hidden rounded-[16px] bg-[#292725] ring-1 ring-[#171717]/10">
              <Image
                src="/assets/portraits/mohamed-elhagan-editorial-bw.jpg"
                alt={
                  locale === "ar"
                    ? "صورة تحريرية لمحمد الهجان بالأبيض والأسود"
                    : "Editorial black and white portrait of Mohamed Elhagan"
                }
                fill
                quality={82}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 440px, 440px"
                className="object-cover object-top"
              />
            </div>
            <blockquote className="mt-6 border-s-2 border-[#B49A78] ps-4 font-editorial italic text-lg sm:text-xl text-[#292725] leading-relaxed">
              {t.about.quote}
            </blockquote>
          </Reveal>

          {/* Biography & Roles */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.22em] text-[#B49A78] font-medium mb-4">
                {t.about.eyebrow}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#171717]">
                {t.about.title}
              </h2>
              <p className="mt-5 sm:mt-6 text-lg sm:text-xl text-[#292725] font-medium leading-relaxed">
                {t.about.lead}
              </p>
            </Reveal>

            <Reveal
              delay={0.06}
              className="mt-5 sm:mt-6 space-y-5 text-[15px] sm:text-[17px] text-[#706B64] leading-[1.8]"
            >
              <p>{t.about.bioP1}</p>
              <p>{t.about.bioP2}</p>
            </Reveal>

            <Reveal delay={0.12} className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#171717]/10">
              <p className="text-xs uppercase tracking-[0.22em] text-[#706B64] mb-5">
                {t.about.rolesLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                {VERIFIED_ROLES.map((role, idx) => (
                  <div
                    key={role.en}
                    className="flex items-baseline gap-3 py-3 px-4 rounded-[10px] bg-[#EEEAE2]/75 border border-[#171717]/8"
                  >
                    <span className="text-[11px] font-mono text-[#B49A78]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-[#171717] font-medium">
                      {role[locale]}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
