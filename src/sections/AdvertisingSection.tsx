import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface AdvertisingSectionProps {
  locale: Locale;
}

export function AdvertisingSection({ locale }: AdvertisingSectionProps) {
  const t = getDictionary(locale);
  const ads = PORTFOLIO_PROJECTS.filter((p) => p.category === "advertisements");
  const flagshipAds = ads.slice(0, 3);
  const additionalAds = ads.slice(3);

  return (
    <section id="advertising" className="bg-[#EEEAE2] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.advertising.eyebrow}
          title={t.advertising.title}
          subtitle={t.advertising.subtitle}
        />

        {/* Flagship 3 Commercial Campaigns */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
          {flagshipAds.map((ad, idx) => (
            <Reveal key={ad.id} delay={idx * 0.05}>
              <article className="group bg-[#F7F5F0] rounded-[16px] border border-[#171717]/8 overflow-hidden h-full flex flex-col transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(23,23,23,0.06)]">
                <a
                  href={ad.mediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[16/9] block overflow-hidden bg-[#171717]"
                >
                  <Image
                    src={ad.image}
                    alt={ad.title[locale]}
                    fill
                    quality={80}
                    sizes="(max-width: 1024px) 92vw, 31vw"
                    className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 end-3 w-10 h-10 rounded-full bg-[#F7F5F0]/95 text-[#171717] group-hover:bg-[#B49A78] flex items-center justify-center transition-colors duration-200">
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  </span>
                </a>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {ad.subtitle && (
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#B49A78] font-medium">
                        {ad.subtitle[locale]}
                      </p>
                    )}
                    <h3 className="mt-2 font-editorial text-2xl text-[#171717] font-medium">
                      {ad.title[locale]}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#706B64] leading-relaxed">
                      {ad.description[locale]}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#171717]/8 flex items-center justify-between text-xs">
                    <span className="text-[#706B64]">{ad.credit[locale]}</span>
                    {ad.mediaUrl && (
                      <a
                        href={ad.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[38px] uppercase tracking-[0.14em] text-[#171717] hover:text-[#B49A78] font-medium transition-colors duration-200"
                      >
                        <span>{t.selectedWork.watchFilm}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Extended Commercial Archive (ProMedia Portfolio) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {additionalAds.map((ad, idx) => (
            <Reveal key={ad.id} delay={Math.min(idx * 0.03, 0.16)}>
              <a
                href={ad.mediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white rounded-[14px] border border-[#171717]/8 overflow-hidden h-full transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(23,23,23,0.06)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#171717]">
                  <Image
                    src={ad.image}
                    alt={ad.title[locale]}
                    fill
                    quality={78}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#B49A78]">
                    {ad.subtitle?.[locale]}
                  </p>
                  <h3 className="mt-1 font-editorial text-lg text-[#171717] group-hover:text-[#B49A78] transition-colors duration-200">
                    {ad.title[locale]}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#706B64]">
                    <span>{ad.credit[locale]}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
