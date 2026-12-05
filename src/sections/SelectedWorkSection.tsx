"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Play, ExternalLink, X } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import {
  PORTFOLIO_PROJECTS,
  EVENTS_GALLERY,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/projects";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";

interface SelectedWorkSectionProps {
  locale: Locale;
}

type FilterKey = "all" | ProjectCategory;

const FILTER_ORDER: FilterKey[] = [
  "all",
  "documentaries",
  "advertisements",
  "tv-programs",
  "music-videos",
  "social-media",
  "events",
];

export function SelectedWorkSection({ locale }: SelectedWorkSectionProps) {
  const t = getDictionary(locale);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  const visibleProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS.filter((p) => p.featured)
      : activeFilter === "events"
        ? []
        : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  const getCategoryLabel = (key: FilterKey) => {
    if (key === "all") return t.selectedWork.all;
    return t.selectedWork.categories[key];
  };

  return (
    <section id="work" className="bg-[#F7F5F0] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.selectedWork.eyebrow}
          title={t.selectedWork.title}
          subtitle={t.selectedWork.subtitle}
        />

        {/* Editorial Filter Bar — 44px touch targets */}
        <div
          role="tablist"
          aria-label={t.selectedWork.title}
          className="mt-8 sm:mt-10 flex flex-wrap gap-2 sm:gap-2.5 border-b border-[#171717]/10 pb-5 sm:pb-6"
        >
          {FILTER_ORDER.map((key) => {
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(key)}
                className={`min-h-[42px] px-4 py-2 rounded-[10px] text-xs uppercase tracking-[0.14em] font-medium transition-all duration-200 active:scale-[0.98] border ${
                  isActive
                    ? "bg-[#171717] text-[#F7F5F0] border-[#171717]"
                    : "bg-white/60 text-[#706B64] border-[#171717]/10 hover:border-[#171717]/35 hover:text-[#171717]"
                }`}
              >
                {getCategoryLabel(key)}
              </button>
            );
          })}
        </div>

        {/* Portfolio Editorial Grid */}
        {activeFilter === "events" ? (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {EVENTS_GALLERY.map((ev) => (
              <article
                key={ev.id}
                className="group bg-white rounded-[16px] border border-[#171717]/8 overflow-hidden transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(23,23,23,0.06)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#292725]">
                  <Image
                    src={ev.image}
                    alt={ev.title[locale]}
                    fill
                    quality={80}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-editorial text-lg text-[#171717]">{ev.title[locale]}</h3>
                  <p className="mt-1.5 text-xs text-[#706B64] leading-relaxed">
                    {ev.caption[locale]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col bg-white rounded-[16px] border border-[#171717]/8 overflow-hidden transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(23,23,23,0.07)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#171717] text-start focus-visible:outline-none"
                  aria-label={`${t.selectedWork.viewDetails}: ${project.title[locale]}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title[locale]}
                    fill
                    quality={80}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 31vw"
                    className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-[#171717]/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  <span className="absolute top-3.5 start-3.5 rounded-[8px] bg-[#171717]/80 text-[#F7F5F0] text-[10px] uppercase tracking-[0.16em] px-2.5 py-1">
                    {t.selectedWork.categories[project.category]}
                  </span>
                  {project.mediaUrl && (
                    <span className="absolute bottom-3.5 end-3.5 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F7F5F0]/95 text-[#171717] group-hover:bg-[#B49A78] transition-colors duration-200">
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    </span>
                  )}
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#171717] font-medium leading-snug">
                      {project.title[locale]}
                    </h3>
                    <p className="mt-2 text-sm text-[#706B64] leading-relaxed line-clamp-3">
                      {project.description[locale]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#171717]/8 flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#706B64]">
                      {project.credit[locale]}
                    </span>
                    {project.mediaUrl && (
                      <a
                        href={project.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[38px] text-xs uppercase tracking-[0.14em] text-[#171717] hover:text-[#B49A78] font-medium whitespace-nowrap transition-colors duration-200"
                      >
                        <span>{t.selectedWork.watchFilm}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Project Detail Modal — Soft Rounded Container + Safe Area */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/80 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-6 pb-safe"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title[locale]}
        >
          <div
            className="animate-modal-in relative bg-[#F7F5F0] text-[#171717] max-w-3xl w-full max-h-[90dvh] overflow-y-auto rounded-[20px] border border-[#171717]/12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={t.selectedWork.closeModal}
              className="absolute top-3.5 end-3.5 z-10 min-w-[44px] min-h-[44px] rounded-full bg-[#171717]/85 text-white hover:bg-[#B49A78] hover:text-[#171717] flex items-center justify-center transition-colors duration-200 active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#171717]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title[locale]}
                fill
                quality={85}
                sizes="(max-width: 768px) 94vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B49A78] font-medium">
                {t.selectedWork.categories[selectedProject.category]}
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl text-[#171717]">
                {selectedProject.title[locale]}
              </h3>
              <p className="mt-3.5 text-sm sm:text-base text-[#706B64] leading-relaxed">
                {selectedProject.description[locale]}
              </p>
              <div className="mt-6 pt-5 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#706B64]">
                  <span className="font-medium text-[#171717]">
                    {selectedProject.credit[locale]}
                  </span>
                  <span className="mx-2">·</span>
                  <span>{t.selectedWork.verifiedSource}</span>
                </div>
                {selectedProject.mediaUrl && (
                  <a
                    href={selectedProject.mediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[12px] bg-[#171717] text-[#F7F5F0] hover:bg-[#B49A78] hover:text-[#171717] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 active:scale-[0.98]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>{t.selectedWork.watchFilm}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
