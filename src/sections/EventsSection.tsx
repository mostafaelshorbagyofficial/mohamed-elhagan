import Image from "next/image";
import type { Locale } from "@/data/verified-profile";
import { EVENTS_GALLERY } from "@/data/projects";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface EventsSectionProps {
  locale: Locale;
}

export function EventsSection({ locale }: EventsSectionProps) {
  const t = getDictionary(locale);

  return (
    <section id="events" className="bg-[#F7F5F0] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.events.eyebrow}
          title={t.events.title}
          subtitle={t.events.subtitle}
        />

        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {EVENTS_GALLERY.map((photo, idx) => (
            <Reveal
              key={photo.id}
              delay={Math.min(idx * 0.03, 0.18)}
              className={idx === 1 || idx === 4 ? "sm:col-span-2" : ""}
            >
              <figure className="group bg-white rounded-[16px] border border-[#171717]/8 overflow-hidden h-full flex flex-col transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(23,23,23,0.06)]">
                <div
                  className={`relative w-full overflow-hidden bg-[#292725] ${
                    idx === 1 || idx === 4 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={photo.image}
                    alt={photo.title[locale]}
                    fill
                    quality={78}
                    sizes={
                      idx === 1 || idx === 4
                        ? "(max-width: 1024px) 92vw, 48vw"
                        : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    }
                    className="object-cover object-center transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-4 sm:p-5 flex-1">
                  <h3 className="font-editorial text-lg sm:text-xl text-[#171717] font-medium">
                    {photo.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#706B64] leading-relaxed">
                    {photo.caption[locale]}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
