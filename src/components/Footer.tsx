import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { PROFILE_CONTACT, SOCIAL_PROFILES } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = getDictionary(locale);
  const homeHref = locale === "ar" ? "/ar" : "/";

  return (
    <footer className="bg-[#171717] text-white border-t border-white/10 pb-safe">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <Link
              href={homeHref}
              aria-label={locale === "ar" ? "محمد الهجان — الصفحة الرئيسية" : "Mohamed Elhagan — Home"}
              className="inline-block transition-opacity duration-200 hover:opacity-90"
            >
              <Image
                src="/assets/brand/elhagan-lockup-horizontal.png"
                alt="ELHAGAN — Mohamed Elhagan Official"
                width={548}
                height={160}
                className="h-9 sm:h-10 w-auto object-contain select-none"
              />
            </Link>
            <p className="mt-3 text-sm text-white/65 max-w-md leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#B49A78]">
              {PROFILE_CONTACT.locations[locale]}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B49A78] mb-4">
              {t.contact.directTitle}
            </p>
            <ul className="space-y-1.5 text-sm text-white/80">
              <li>
                <a
                  href={`mailto:${PROFILE_CONTACT.email}`}
                  className="inline-flex items-center min-h-[38px] hover:text-[#B49A78] transition-colors duration-200"
                >
                  {PROFILE_CONTACT.email}
                </a>
              </li>
              <li dir="ltr" className={locale === "ar" ? "text-right" : "text-left"}>
                <a
                  href={PROFILE_CONTACT.phoneEgyptHref}
                  className="inline-flex items-center min-h-[38px] hover:text-[#B49A78] transition-colors duration-200"
                >
                  EG: {PROFILE_CONTACT.phoneEgypt}
                </a>
              </li>
              <li dir="ltr" className={locale === "ar" ? "text-right" : "text-left"}>
                <a
                  href={PROFILE_CONTACT.phoneFranceHref}
                  className="inline-flex items-center min-h-[38px] hover:text-[#B49A78] transition-colors duration-200"
                >
                  FR: {PROFILE_CONTACT.phoneFrance}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B49A78] mb-4">
              {t.mediaPresence.followTitle}
            </p>
            <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-sm text-white/80">
              {SOCIAL_PROFILES.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[38px] hover:text-[#B49A78] transition-colors duration-200"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {t.nav.brand}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={t.nav.switchHref}
              className="inline-flex items-center min-h-[40px] hover:text-[#B49A78] transition-colors duration-200"
            >
              {t.nav.switchLabel}
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 min-h-[40px] hover:text-[#B49A78] transition-colors duration-200"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
