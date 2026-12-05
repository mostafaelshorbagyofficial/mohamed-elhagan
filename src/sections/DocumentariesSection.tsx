import Image from "next/image";
import { Play, ExternalLink } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface DocumentariesSectionProps {
  locale: Locale;
}

export function DocumentariesSection({ locale }: DocumentariesSectionProps) {
  const t = getDictionary(locale);
  const docs = PORTFOLIO_PROJECTS.filter((p) => p.category === "documentaries");

  return (
    <section id="documentaries" className="bg-[#171717] text-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.documentaries.eyebrow}
          title={t.documentaries.title}
          subtitle={t.documentaries.subtitle}
          dark
        />

        <div className="mt-12 sm:mt-14 space-y-10 sm:space-y-14 lg:space-y-16">
          {docs.map((doc, idx) => (
            <Reveal key={doc.id} delay={idx * 0.05}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center border-t border-white/10 pt-8 sm:pt-10">
                <div
                  className={`lg:col-span-8 ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
                >
                  <a
                    href={doc.mediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[16px] bg-[#292725] ring-1 ring-white/10"
                  >
                    <Image
                      src={doc.image}
                      alt={doc.title[locale]}
                      fill
                      quality={82}
                      sizes="(max-width: 1024px) 92vw, 62vw"
                      className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/70 via-transparent to-transparent" />
                    <span className="absolute bottom-4 end-4 inline-flex items-center gap-2 rounded-[10px] bg-[#F7F5F0] text-[#171717] group-hover:bg-[#B49A78] px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-200">
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Vimeo</span>
                    </span>
                  </a>
                </div>

                <div
                  className={`lg:col-span-4 ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}
                >
                  <span className="text-xs font-mono text-[#B49A78]">
                    {String(idx + 1).padStart(2, "0")} / 03
                  </span>
                  {doc.subtitle && (
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/55">
                      {doc.subtitle[locale]}
                    </p>
                  )}
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl text-white font-medium leading-tight">
                    {doc.title[locale]}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-base text-white/70 leading-relaxed">
                    {doc.description[locale]}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#B49A78]">
                    {doc.credit[locale]}
                  </p>
                  {doc.mediaUrl && (
                    <a
                      href={doc.mediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 min-h-[42px] text-xs uppercase tracking-[0.18em] text-white hover:text-[#B49A78] border-b border-white/25 hover:border-[#B49A78] pb-1 transition-colors duration-200"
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
    </section>
  );
}
