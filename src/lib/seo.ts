import type { Metadata } from "next";
import type { Locale } from "@/data/verified-profile";
import { PROFILE_CONTACT, SOCIAL_PROFILES } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.elhagan.com";

export function buildPageMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const canonicalPath = locale === "ar" ? "/ar" : "/";

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      shortcut: ["/favicon.ico"],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: "/",
        ar: "/ar",
      },
    },
    openGraph: {
      type: "profile",
      url: canonicalPath,
      title: t.meta.title,
      description: t.meta.description,
      siteName: locale === "ar" ? "محمد الهجان" : "Mohamed Elhagan",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [
        {
          url: "/assets/portraits/mohamed-elhagan-hero.jpg",
          width: 447,
          height: 447,
          alt: locale === "ar" ? "محمد الهجان — مدير إبداعي ومنتج وإعلامي" : "Mohamed Elhagan — Creative Director & Producer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: ["/assets/portraits/mohamed-elhagan-hero.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: locale === "ar" ? "محمد الهجان" : "Mohamed Elhagan",
        alternateName: locale === "ar" ? "Mohamed Elhagan" : "محمد الهجان",
        url: SITE_URL,
        image: `${SITE_URL}/assets/portraits/mohamed-elhagan-hero.jpg`,
        jobTitle:
          locale === "ar"
            ? "مدير إبداعي ومنتج وإعلامي — المؤسس والرئيس التنفيذي لـ ProMedia"
            : "Creative Director, Media Personality, Producer & Founder/CEO of ProMedia Production House",
        email: `mailto:${PROFILE_CONTACT.email}`,
        sameAs: SOCIAL_PROFILES.map((s) => s.url),
        alumniOf: [
          { "@type": "EducationalOrganization", name: "CICF — Paris, France" },
          { "@type": "CollegeOrUniversity", name: "Cairo University" },
          { "@type": "CollegeOrUniversity", name: "Université Française du Caire" },
        ],
        worksFor: {
          "@type": "Organization",
          name: "ProMedia Production House",
          url: PROFILE_CONTACT.promediaUrl,
        },
      },
      {
        "@type": "Organization",
        name: "ProMedia Production House",
        url: PROFILE_CONTACT.promediaUrl,
        foundingDate: "2014",
        founder: {
          "@type": "Person",
          name: "Mohamed Elhagan",
        },
      },
    ],
  };
}
