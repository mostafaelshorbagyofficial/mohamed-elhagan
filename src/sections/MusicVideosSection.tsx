import Image from "next/image";
import { Play, ExternalLink } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface MusicVideosSectionProps {
  locale: Locale;
}

export function MusicVideosSection({ locale }: MusicVideosSectionProps) {
  const t = getDictionary(locale);
  const clips = PORTFOLIO_PROJECTS.filter((p) => p.category === "music-videos");

  return (
    <section id="music-videos" className="bg-[#292725] text-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.musicVideos.eyebrow}
          title={t.musicVideos.title}
          subtitle={t.musicVideos.subtitle}
          dark
        />

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {clips.map((clip, idx) => (
            <Reveal key={clip.id} delay={idx * 0.06}>
              <article className="group rounded-[16px] border border-white/10 bg-[#171717]/65 overflow-hidden h-full flex flex-col transition-colors duration-300 hover:border-[#B49A78]/35">
                <a
                  href={clip.mediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[16/9] block overflow-hidden bg-black"
                >
                  <Image
                    src={clip.image}
                    alt={clip.title[locale]}
                    fill
                    quality={80}
                    sizes="(max-width: 768px) 92vw, 31vw"
                    className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3.5 end-3.5 w-10 h-10 rounded-full bg-[#F7F5F0] text-[#171717] group-hover:bg-[#B49A78] flex items-center justify-center transition-colors duration-200">
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  </span>
                </a>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {clip.subtitle && (
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#B49A78]">
                        {clip.subtitle[locale]}
                      </p>
                    )}
                    <h3 className="mt-2 font-editorial text-2xl text-white font-medium">
                      {clip.title[locale]}
                    </h3>
                    <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                      {clip.description[locale]}
                    </p>
                  </div>
                  {clip.mediaUrl && (
                    <a
                      href={clip.mediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 min-h-[40px] text-xs uppercase tracking-[0.16em] text-[#B49A78] hover:text-white transition-colors duration-200"
                    >
                      <span>{t.selectedWork.watchFilm} (YouTube)</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
