import type { Locale } from "@/data/verified-profile";
import { buildJsonLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { ImpactSection } from "@/sections/ImpactSection";
import { JourneySection } from "@/sections/JourneySection";
import { SelectedWorkSection } from "@/sections/SelectedWorkSection";
import { DocumentariesSection } from "@/sections/DocumentariesSection";
import { AdvertisingSection } from "@/sections/AdvertisingSection";
import { TelevisionSection } from "@/sections/TelevisionSection";
import { MusicVideosSection } from "@/sections/MusicVideosSection";
import { ProMediaSection } from "@/sections/ProMediaSection";
import { PartnersSection } from "@/sections/PartnersSection";
import { EventsSection } from "@/sections/EventsSection";
import { MediaPresenceSection } from "@/sections/MediaPresenceSection";
import { ContactSection } from "@/sections/ContactSection";

interface HomePageProps {
  locale: Locale;
}

export function HomePage({ locale }: HomePageProps) {
  const jsonLd = buildJsonLd(locale);

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header locale={locale} />
      <main>
        <HeroSection locale={locale} />
        <AboutSection locale={locale} />
        <ImpactSection locale={locale} />
        <JourneySection locale={locale} />
        <SelectedWorkSection locale={locale} />
        <DocumentariesSection locale={locale} />
        <AdvertisingSection locale={locale} />
        <TelevisionSection locale={locale} />
        <MusicVideosSection locale={locale} />
        <ProMediaSection locale={locale} />
        <PartnersSection locale={locale} />
        <EventsSection locale={locale} />
        <MediaPresenceSection locale={locale} />
        <ContactSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
