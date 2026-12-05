import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { PROFILE_CONTACT, PROMEDIA_SERVICES } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface ProMediaSectionProps {
  locale: Locale;
}

export function ProMediaSection({ locale }: ProMediaSectionProps) {
  const t = getDictionary(locale);

  return (
    <section id="promedia" className="bg-[#F7F5F0] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={t.promedia.eyebrow}
              title={t.promedia.title}
              subtitle={t.promedia.subtitle}
            />

            <Reveal delay={0.08} className="mt-8 sm:mt-10 grid grid-cols-2 gap-5 sm:gap-6 border-y border-[#171717]/10 py-6 sm:py-7">
              <div>
                <p className="font-editorial text-4xl sm:text-5xl text-[#171717]">
                  {t.promedia.statFounded}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#706B64] leading-snug">
                  {t.promedia.statFoundedLabel}
                </p>
              </div>
              <div>
                <p className="font-editorial text-4xl sm:text-5xl text-[#B49A78]">
                  {t.promedia.statCreators}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#706B64] leading-snug">
                  {t.promedia.statCreatorsLabel}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
              <a
                href={PROFILE_CONTACT.promediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[12px] bg-[#171717] text-[#F7F5F0] hover:bg-[#B49A78] hover:text-[#171717] px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 active:scale-[0.985]"
              >
                <span>{t.promedia.visitSite}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://vimeo.com/promediaproduction"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[12px] border border-[#171717]/20 text-[#171717] hover:border-[#B49A78] hover:text-[#B49A78] px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 active:scale-[0.985]"
              >
                <span>{t.promedia.visitVimeo}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          {/* Authentic Studio Photography from ProMedia Archive */}
          <Reveal delay={0.06} className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[16px] bg-[#171717] ring-1 ring-[#171717]/10">
              <Image
                src="/assets/backgrounds/promedia-studio-bts.jpg"
                alt={
                  locale === "ar"
                    ? "محمد الهجان في كواليس استوديو بروميديا للإنتاج الإعلامي"
                    : "Mohamed Elhagan on set at ProMedia Production House studio"
                }
                fill
                quality={80}
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[21/9] overflow-hidden rounded-[16px] bg-[#292725] ring-1 ring-[#171717]/10">
              <Image
                src="/assets/backgrounds/promedia-production-set.jpg"
                alt={
                  locale === "ar"
                    ? "تجهيزات التصوير متعدد الكاميرات في استوديو بروميديا"
                    : "Multi-camera studio production setup at ProMedia"
                }
                fill
                quality={80}
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Confirmed ProMedia Services Grid */}
        <div className="mt-16 sm:mt-20">
          <p className="text-xs uppercase tracking-[0.22em] text-[#706B64] pb-4 border-b border-[#171717]/10 mb-7 sm:mb-8">
            {t.promedia.servicesTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROMEDIA_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={Math.min(idx * 0.03, 0.16)}>
                <div className="bg-[#EEEAE2]/75 rounded-[14px] border border-[#171717]/8 p-5 sm:p-6 h-full">
                  <span className="text-xs font-mono text-[#B49A78]">{svc.index}</span>
                  <h3 className="mt-2.5 font-editorial text-xl text-[#171717] font-medium">
                    {svc.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-[#706B64] leading-relaxed">
                    {svc.description[locale]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
