"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle } from "lucide-react";
import type { Locale } from "@/data/verified-profile";
import { PROFILE_CONTACT } from "@/data/verified-profile";
import { getDictionary } from "@/content/dictionaries";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

interface ContactSectionProps {
  locale: Locale;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent" }
  | { status: "unconfigured"; mailtoUrl: string }
  | { status: "error"; message: string };

export function ContactSection({ locale }: ContactSectionProps) {
  const t = getDictionary(locale);
  const categories = t.contact.categories;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(categories[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  function resetForm() {
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
    setSubmitState({ status: "idle" });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setSubmitState({ status: "error", message: t.contact.form.errorRequired });
      return;
    }

    setSubmitState({ status: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, inquiryType, message, website }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        status?: "sent" | "unconfigured";
        mailtoUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setSubmitState({
          status: "error",
          message: data.error || t.contact.form.errorGeneric,
        });
        return;
      }

      if (data.status === "sent") {
        setSubmitState({ status: "sent" });
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      } else {
        setSubmitState({
          status: "unconfigured",
          mailtoUrl: data.mailtoUrl || `mailto:${PROFILE_CONTACT.email}`,
        });
      }
    } catch {
      setSubmitState({ status: "error", message: t.contact.form.errorGeneric });
    }
  }

  const fieldCls =
    "w-full min-h-[48px] rounded-[12px] bg-[#F7F5F0] border border-[#171717]/12 px-4 py-3 text-base sm:text-sm text-[#171717] placeholder:text-[#706B64]/60 focus:border-[#B49A78] focus:bg-white focus:outline-none transition-colors duration-200";

  return (
    <section id="contact" className="bg-[#F7F5F0] text-[#171717] py-16 sm:py-24 lg:py-32">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Collaboration Categories & Verified Direct Details */}
          <div className="lg:col-span-5 space-y-8 sm:space-y-10">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.22em] text-[#706B64] mb-4">
                {t.contact.categoriesLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const selected = inquiryType === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setInquiryType(cat)}
                      className={`min-h-[42px] px-3.5 py-2 rounded-[10px] text-xs tracking-wide border transition-all duration-200 active:scale-[0.98] ${
                        selected
                          ? "bg-[#171717] text-[#F7F5F0] border-[#171717]"
                          : "bg-[#EEEAE2]/75 text-[#292725] border-[#171717]/10 hover:border-[#B49A78]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal
              delay={0.06}
              className="bg-[#EEEAE2] rounded-[16px] border border-[#171717]/8 p-6 sm:p-7 space-y-5"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-[#B49A78] font-medium">
                {t.contact.directTitle}
              </p>

              <div className="space-y-3.5 text-sm">
                <a
                  href={`mailto:${PROFILE_CONTACT.email}`}
                  className="flex items-start gap-3.5 min-h-[44px] py-1 hover:text-[#B49A78] transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 mt-1 text-[#B49A78] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#706B64]">{t.contact.emailLabel}</p>
                    <p className="font-medium text-[#171717]">{PROFILE_CONTACT.email}</p>
                  </div>
                </a>

                <a
                  href={PROFILE_CONTACT.phoneEgyptHref}
                  className="flex items-start gap-3.5 min-h-[44px] py-1 hover:text-[#B49A78] transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 mt-1 text-[#B49A78] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#706B64]">{t.contact.egyptLabel}</p>
                    <p className="font-medium text-[#171717]" dir="ltr">
                      {PROFILE_CONTACT.phoneEgypt}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 min-h-[44px] py-1 hover:text-[#B49A78] transition-colors duration-200"
                >
                  <MessageCircle
                    className="w-4 h-4 mt-1 text-[#B49A78] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#706B64]">{t.contact.whatsappLabel}</p>
                    <p className="font-medium text-[#171717]" dir="ltr">
                      {PROFILE_CONTACT.whatsapp}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_CONTACT.phoneFranceHref}
                  className="flex items-start gap-3.5 min-h-[44px] py-1 hover:text-[#B49A78] transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 mt-1 text-[#B49A78] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#706B64]">{t.contact.franceLabel}</p>
                    <p className="font-medium text-[#171717]" dir="ltr">
                      {PROFILE_CONTACT.phoneFrance}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 py-1">
                  <MapPin className="w-4 h-4 mt-1 text-[#B49A78] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#706B64]">{t.contact.locationLabel}</p>
                    <p className="font-medium text-[#171717]">
                      {PROFILE_CONTACT.locations[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Collaboration Form (16px inputs prevent iOS Safari zoom) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="bg-white rounded-[18px] border border-[#171717]/8 p-6 sm:p-10 shadow-[0_8px_30px_rgba(23,23,23,0.03)]">
              {submitState.status === "sent" ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#B49A78] mx-auto" />
                  <h3 className="font-editorial text-2xl text-[#171717]">
                    {t.contact.form.sentTitle}
                  </h3>
                  <p className="text-sm text-[#706B64] max-w-md mx-auto">
                    {t.contact.form.sentBody}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 inline-flex items-center justify-center gap-2 min-h-[46px] rounded-[12px] border border-[#171717] px-6 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-[#171717] hover:text-white"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              ) : submitState.status === "unconfigured" ? (
                <div className="py-6 sm:py-8 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#B49A78] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-editorial text-2xl text-[#171717]">
                        {t.contact.form.unconfiguredTitle}
                      </h3>
                      <p className="mt-2 text-sm text-[#706B64] leading-relaxed">
                        {t.contact.form.unconfiguredBody}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                    <a
                      href={submitState.mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[12px] bg-[#171717] text-[#F7F5F0] hover:bg-[#B49A78] hover:text-[#171717] px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 active:scale-[0.985]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{t.contact.form.openMailto}</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-[12px] border border-[#171717]/20 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#171717] hover:border-[#171717] transition-all duration-200 active:scale-[0.985]"
                    >
                      {t.contact.form.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
                  {/* Honeypot field hidden from real users */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-[0.16em] text-[#706B64] mb-2"
                      >
                        {t.contact.form.name} *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        className={fieldCls}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-[0.16em] text-[#706B64] mb-2"
                      >
                        {t.contact.form.email} *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contact.form.emailPlaceholder}
                        className={fieldCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs uppercase tracking-[0.16em] text-[#706B64] mb-2"
                      >
                        {t.contact.form.company}
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.contact.form.companyPlaceholder}
                        className={fieldCls}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-xs uppercase tracking-[0.16em] text-[#706B64] mb-2"
                      >
                        {t.contact.form.inquiryType}
                      </label>
                      <select
                        id="contact-type"
                        name="inquiryType"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className={fieldCls}
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-[0.16em] text-[#706B64] mb-2"
                    >
                      {t.contact.form.message} *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full rounded-[12px] bg-[#F7F5F0] border border-[#171717]/12 px-4 py-3 text-base sm:text-sm text-[#171717] placeholder:text-[#706B64]/60 focus:border-[#B49A78] focus:bg-white focus:outline-none transition-colors duration-200 resize-y"
                    />
                  </div>

                  {submitState.status === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-[12px] bg-[#EEEAE2] border border-[#171717]/15 px-4 py-3 text-xs text-[#171717]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#B49A78] shrink-0 mt-0.5" />
                      <span>{submitState.message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitState.status === "submitting"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] rounded-[12px] bg-[#171717] text-[#F7F5F0] hover:bg-[#B49A78] hover:text-[#171717] disabled:opacity-60 px-7 py-3 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-200 active:scale-[0.985]"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {submitState.status === "submitting"
                        ? t.contact.form.submitting
                        : t.contact.form.submit}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
