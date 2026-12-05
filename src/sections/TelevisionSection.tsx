import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface TelevisionSectionProps {
  locale: Locale;
}

export function TelevisionSection({ locale }: TelevisionSectionProps) {
  const t = getDictionary(locale);
  const tvShows = PORTFOLIO_PROJECTS.filter((p) => p.category === "tv-programs");
  const socialShows = PORTFOLIO_PROJECTS.filter((p) => p.category === "social-media");

  return (
    <section id="television" className="bg-[#F7F5F0] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.television.eyebrow}
          title={t.television.title}
          subtitle={t.television.subtitle}
        />

        {/* Broadcast TV Programs */}
        <div className="mt-12 sm:mt-14">
          <p className="text-xs uppercase tracking-[0.22em] text-[#706B64] pb-4 border-b border-[#171717]/10 mb-7 sm:mb-8">
            {t.television.tvSubheading}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {tvShows.map((show, idx) => (
              <Reveal key={show.id} delay={idx * 0.05}>
                <article className="group bg-white rounded-[16px] border border-[#171717]/8 overflow-hidden h-full flex flex-col transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(23,23,23,0.06)]">
                  <a
                    href={show.mediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative aspect-[16/10] block overflow-hidden bg-[#171717]"
                  >
                    <Image
                      src={show.image}
                      alt={show.title[locale]}
                      fill
                      quality={80}
                      sizes="(max-width: 768px) 92vw, 31vw"
                      className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 end-3 w-10 h-10 rounded-full bg-[#F7F5F0]/95 text-[#171717] group-hover:bg-[#B49A78] flex items-center justify-center transition-colors duration-200">
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    </span>
                  </a>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {show.subtitle && (
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#B49A78]">
                          {show.subtitle[locale]}
                        </p>
                      )}
                      <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl text-[#171717]">
                        {show.title[locale]}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#706B64] leading-relaxed">
                        {show.description[locale]}
                      </p>
                    </div>
                    {show.mediaUrl && (
                      <a
                        href={show.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 min-h-[38px] text-xs uppercase tracking-[0.16em] text-[#171717] hover:text-[#B49A78] font-medium transition-colors duration-200"
                      >
                        <span>{t.selectedWork.watchFilm}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Social Media Flagship Shows */}
        <div className="mt-14 sm:mt-16">
          <p className="text-xs uppercase tracking-[0.22em] text-[#706B64] pb-4 border-b border-[#171717]/10 mb-7 sm:mb-8">
            {t.television.socialSubheading}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {socialShows.map((show, idx) => (
              <Reveal key={show.id} delay={idx * 0.05}>
                <article className="group bg-[#EEEAE2]/75 rounded-[16px] border border-[#171717]/8 overflow-hidden h-full flex flex-col transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(23,23,23,0.06)]">
                  <a
                    href={show.mediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative aspect-[16/10] block overflow-hidden bg-[#171717]"
                  >
                    <Image
                      src={show.image}
                      alt={show.title[locale]}
                      fill
                      quality={80}
                      sizes="(max-width: 768px) 92vw, 31vw"
                      className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 end-3 w-10 h-10 rounded-full bg-[#171717]/85 text-[#F7F5F0] group-hover:bg-[#B49A78] group-hover:text-[#171717] flex items-center justify-center transition-colors duration-200">
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    </span>
                  </a>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {show.subtitle && (
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#B49A78] font-medium">
                          {show.subtitle[locale]}
                        </p>
                      )}
                      <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl text-[#171717]">
                        {show.title[locale]}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#706B64] leading-relaxed">
                        {show.description[locale]}
                      </p>
                    </div>
                    {show.mediaUrl && (
                      <a
                        href={show.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 min-h-[38px] text-xs uppercase tracking-[0.16em] text-[#171717] hover:text-[#B49A78] font-medium transition-colors duration-200"
                      >
                        <span>{t.selectedWork.watchFilm}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
