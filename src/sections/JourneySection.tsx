import { Briefcase, GraduationCap } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface JourneySectionProps {
  locale: Locale;
}

export function JourneySection({ locale }: JourneySectionProps) {
  const t = getDictionary(locale);

  return (
    <section id="journey" className="bg-[#EEEAE2] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.journey.eyebrow}
          title={t.journey.title}
          subtitle={t.journey.subtitle}
        />

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Professional Experience Column */}
          <div className="lg:col-span-7">
            <Reveal className="flex items-center gap-3 pb-4 border-b border-[#171717]/12 mb-6 sm:mb-8">
              <Briefcase className="w-4 h-4 text-[#B49A78]" aria-hidden="true" />
              <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#171717]">
                {t.journey.experienceTitle}
              </h3>
            </Reveal>

            <ol className="space-y-0 divide-y divide-[#171717]/10">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <li className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline">
                    <div className="sm:col-span-4">
                      <span className="inline-block text-xs font-mono tracking-wider uppercase text-[#B49A78] bg-[#F7F5F0] px-3 py-1 rounded-[8px] border border-[#171717]/8">
                        {item.period[locale]}
                      </span>
                    </div>
                    <div className="sm:col-span-8">
                      <h4 className="font-editorial text-xl sm:text-2xl text-[#171717] font-medium">
                        {item.title[locale]}
                      </h4>
                      <p className="mt-1 text-sm sm:text-base text-[#292725]">
                        {item.organization[locale]}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#706B64]">
                        {item.location[locale]}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <p className="mt-6 text-xs text-[#706B64] leading-relaxed">
              {t.journey.overlapNote}
            </p>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5">
            <Reveal className="flex items-center gap-3 pb-4 border-b border-[#171717]/12 mb-6 sm:mb-8">
              <GraduationCap className="w-4 h-4 text-[#B49A78]" aria-hidden="true" />
              <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#171717]">
                {t.journey.educationTitle}
              </h3>
            </Reveal>

            <ol className="space-y-4 sm:space-y-5">
              {EDUCATION_TIMELINE.map((edu, idx) => (
                <Reveal key={edu.id} delay={idx * 0.05}>
                  <li className="bg-[#F7F5F0] p-5 sm:p-7 rounded-[14px] border border-[#171717]/8">
                    <span className="inline-block text-xs font-mono tracking-wider text-[#B49A78]">
                      {edu.period[locale]}
                    </span>
                    <h4 className="mt-2 font-editorial text-xl sm:text-2xl text-[#171717] font-medium">
                      {edu.title[locale]}
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-base text-[#292725]">
                      {edu.organization[locale]}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#706B64]">
                      {edu.location[locale]}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
