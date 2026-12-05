import type { Locale } from "@/data/verified-profile";
import { IMPACT_METRICS } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { AnimatedStat } from "@/components/AnimatedStat";

interface ImpactSectionProps {
  locale: Locale;
}

export function ImpactSection({ locale }: ImpactSectionProps) {
  const t = getDictionary(locale);

  return (
    <section id="impact" className="bg-[#292725] text-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.impact.eyebrow}
          title={t.impact.title}
          subtitle={t.impact.subtitle}
          dark
        />

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {IMPACT_METRICS.map((metric, idx) => (
            <Reveal
              key={metric.id}
              delay={idx * 0.06}
              className="rounded-[16px] border border-white/10 border-t-[#B49A78]/55 bg-white/[0.025] p-6 sm:p-8"
            >
              <div className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-medium text-white tracking-tight">
                <AnimatedStat
                  value={metric.value}
                  displayEn={metric.displayEn}
                  displayAr={metric.displayAr}
                  locale={locale}
                />
              </div>
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-[#B49A78] font-medium">
                {metric.label[locale]}
              </p>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">
                {metric.sublabel[locale]}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14} className="mt-10 pt-6 border-t border-white/10">
          <p className="text-xs text-white/50 leading-relaxed max-w-3xl">
            {t.impact.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
