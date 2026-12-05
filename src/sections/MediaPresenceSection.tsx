import { ExternalLink, PlayCircle } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { YOUTUBE_SHOWS_ARCHIVE } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface MediaPresenceSectionProps {
  locale: Locale;
}

export function MediaPresenceSection({ locale }: MediaPresenceSectionProps) {
  const t = getDictionary(locale);

  return (
    <section id="media" className="bg-[#171717] text-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.mediaPresence.eyebrow}
          title={t.mediaPresence.title}
          subtitle={t.mediaPresence.subtitle}
          dark
        />

        {/* Verified YouTube Show Archive — Full-Width Editorial Grid */}
        <div className="mt-12 sm:mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B49A78]">
              {t.mediaPresence.showsHeading}
            </p>
            <a
              href="https://www.youtube.com/@MohamedElhagan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] text-xs uppercase tracking-[0.16em] text-white/75 hover:text-[#B49A78] transition-colors duration-200"
            >
              <span>{t.mediaPresence.openChannel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
            {YOUTUBE_SHOWS_ARCHIVE.map((show, idx) => (
              <Reveal key={show.id} delay={Math.min(idx * 0.025, 0.16)}>
                <a
                  href={show.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 px-4 sm:px-5 min-h-[68px] flex items-center justify-between gap-4 rounded-[14px] bg-white/[0.025] border border-white/8 hover:border-[#B49A78]/45 hover:bg-white/[0.045] transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <PlayCircle
                      className="w-5 h-5 text-[#B49A78] shrink-0 transition-transform duration-200 group-hover:scale-105"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="font-editorial text-lg sm:text-xl text-white group-hover:text-[#B49A78] transition-colors duration-200 truncate">
                        {show.title[locale]}
                      </h3>
                      <p className="text-xs text-white/55">{show.category[locale]}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono text-white/75 bg-white/5 px-2.5 py-1 rounded-[8px] border border-white/10">
                      {show.episodes} {t.mediaPresence.episodesLabel}
                    </span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-white/40 group-hover:text-[#B49A78] transition-colors duration-200"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
