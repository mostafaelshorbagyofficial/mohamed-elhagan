import Image from "next/image";
import type { Locale } from "@/data/verified-profile";
import { SUCCESS_PARTNERS } from "@/data/partners";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface PartnersSectionProps {
  locale: Locale;
}

export function PartnersSection({ locale }: PartnersSectionProps) {
  const t = getDictionary(locale);

  return (
    <section id="partners" className="bg-[#EEEAE2] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.partners.eyebrow}
          title={t.partners.title}
          subtitle={t.partners.subtitle}
        />

        <div className="mt-12 sm:mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-5">
          {SUCCESS_PARTNERS.map((partner, idx) => (
            <Reveal key={partner.id} delay={Math.min(idx * 0.02, 0.18)}>
              <div className="group bg-white rounded-[14px] border border-[#171717]/8 hover:border-[#B49A78]/65 transition-all duration-200 p-4 sm:p-5 flex flex-col items-center justify-between aspect-[4/3]">
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={partner.logo}
                    alt={partner.name[locale]}
                    fill
                    quality={80}
                    sizes="(max-width: 640px) 42vw, (max-width: 1024px) 22vw, 18vw"
                    className="object-contain p-1.5 sm:p-2 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <span className="sr-only">{partner.name[locale]}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <p className="text-xs text-[#706B64] leading-relaxed max-w-3xl">
            {t.partners.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
