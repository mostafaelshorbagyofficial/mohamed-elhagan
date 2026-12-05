"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Globe } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const t = getDictionary(locale);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 36);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll when mobile menu is open (iOS Safari friendly)
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#journey", label: t.nav.journey },
    { href: "#work", label: t.nav.work },
    { href: "#promedia", label: t.nav.promedia },
    { href: "#events", label: t.nav.events },
    { href: "#media", label: t.nav.media },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,border-color,padding] duration-200 ease-out ${
        scrolled
          ? "bg-[#F7F5F0]/95 backdrop-blur-sm border-b border-[#171717]/10 shadow-[0_2px_16px_rgba(23,23,23,0.06)] pt-safe-header-scrolled pb-2.5"
          : "bg-[#171717]/55 pt-safe-header pb-3.5"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        <a
          href="#top"
          className={`font-editorial text-sm sm:text-lg lg:text-xl tracking-[0.1em] sm:tracking-[0.14em] uppercase font-medium truncate min-w-0 py-1.5 transition-colors duration-200 ${
            scrolled ? "text-[#171717]" : "text-white"
          }`}
        >
          {t.nav.brand}
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 shrink-0">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.16em] font-medium py-1.5 transition-colors duration-200 ${
                scrolled
                  ? "text-[#171717]/85 hover:text-[#B49A78]"
                  : "text-white/90 hover:text-[#B49A78]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href={t.nav.switchHref}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[38px] px-3.5 rounded-[10px] text-xs tracking-wider border font-medium transition-all duration-200 active:scale-[0.97] ${
              scrolled
                ? "border-[#171717]/18 text-[#171717] hover:border-[#B49A78] hover:text-[#B49A78]"
                : "border-white/30 text-white hover:border-[#B49A78] hover:text-[#B49A78]"
            }`}
            aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.switchLabel}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[10px] transition-all duration-200 active:scale-[0.96] ${
              scrolled
                ? "text-[#171717] hover:bg-[#171717]/6"
                : "text-white hover:bg-white/10"
            }`}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Refined Mobile Drawer with smooth height/opacity transition & RTL support */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-250 ease-out ${
          mobileOpen ? "max-h-[460px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="mx-4 mt-2.5 mb-3 rounded-[16px] bg-[#171717] text-white border border-white/10 shadow-2xl px-5 py-4 pb-safe">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] flex items-center text-sm uppercase tracking-[0.15em] text-white/90 hover:text-[#B49A78] border-b border-white/8 last:border-b-0 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
