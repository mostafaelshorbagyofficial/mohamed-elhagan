import { ExternalLink, PlayCircle } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { SOCIAL_PROFILES, YOUTUBE_SHOWS_ARCHIVE } from "@/data/verified-profile";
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

        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Verified YouTube Show Index */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 mb-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B49A78]">
                {t.mediaPresence.showsHeading}
              </p>
              <a
                href="https://www.youtube.com/@MohamedElhagan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] text-xs uppercase tracking-[0.16em] text-white/75 hover:text-[#B49A78] transition-colors duration-200"
              >
                <span>{t.mediaPresence.openChannel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="divide-y divide-white/8">
              {YOUTUBE_SHOWS_ARCHIVE.map((show, idx) => (
                <Reveal key={show.id} delay={Math.min(idx * 0.025, 0.16)}>
                  <a
                    href={show.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3.5 min-h-[56px] flex items-center justify-between gap-4 rounded-[10px] hover:bg-white/[0.04] px-3 -mx-3 transition-colors duration-200"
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

          {/* Official Verified Channels */}
          <div className="lg:col-span-4">
            <div className="bg-[#292725] rounded-[16px] border border-white/10 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B49A78] pb-4 border-b border-white/10 mb-5">
                {t.mediaPresence.followTitle}
              </p>
              <ul className="space-y-1">
                {SOCIAL_PROFILES.map((profile) => (
                  <li key={profile.id}>
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between min-h-[52px] py-2 border-b border-white/8 last:border-b-0 hover:border-[#B49A78]/50 transition-colors duration-200"
                    >
                      <div>
                        <p className="text-sm font-medium text-white group-hover:text-[#B49A78] transition-colors duration-200">
                          {profile.name}
                        </p>
                        <p className="text-xs text-white/55" dir="ltr">
                          {profile.handle}
                        </p>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 text-white/40 group-hover:text-[#B49A78] transition-colors duration-200"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
