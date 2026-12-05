import type { Locale } from "@/data/verified-profile";
import { IMPACT_METRICS, SOCIAL_PROFILES } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { AnimatedStat } from "@/components/AnimatedStat";
import { SocialBrandIcon } from "@/components/SocialBrandIcons";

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

        {/* Three Statistics Cards (preserved intact) */}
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

        {/* Official Verified Social Media Icon Gallery */}
        <Reveal delay={0.12} className="mt-10 sm:mt-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B49A78] font-medium">
              {t.mediaPresence.followTitle}
            </p>
            <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {SOCIAL_PROFILES.map((profile) => {
              const shortName = profile.id === "vimeo" ? "Vimeo" : profile.name;
              const ariaLabel =
                locale === "ar"
                  ? `الحساب الرسمي لمحمد الهجان على ${profile.name}`
                  : `Mohamed Elhagan official ${profile.name} profile`;

              return (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ariaLabel}
                  title={`${profile.name} — ${profile.handle}`}
                  className="group flex flex-col items-center justify-center gap-2.5 min-h-[82px] sm:min-h-[92px] px-3 py-4 rounded-[14px] bg-white/[0.03] border border-white/10 text-white/85 hover:text-[#F7F5F0] hover:bg-white/[0.065] hover:border-[#B49A78]/55 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out"
                >
                  <SocialBrandIcon
                    id={profile.id}
                    className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#F7F5F0] group-hover:text-[#B49A78] transition-[transform,color] duration-200 ease-out group-hover:scale-[1.08]"
                  />
                  <span className="text-[11px] sm:text-xs tracking-[0.12em] uppercase text-white/65 group-hover:text-white transition-colors duration-200 text-center leading-tight">
                    {shortName}
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>

        {/* Explanatory Footnote (preserved intact) */}
        <Reveal delay={0.16} className="mt-10 pt-6 border-t border-white/10">
          <p className="text-xs text-white/50 leading-relaxed max-w-3xl">
            {t.impact.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
