"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { candidateProfile } from "@content/profile";
import { dict, tr } from "@content/i18n-v2";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { BlurFade } from "@/components/magicui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { trackEvent } from "@/lib/analytics";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

/**
 * PRD v2.3 S6 — Clean 2-Column Contact Section (100% Synced ID / EN)
 */
export function ContactSection() {
  const { locale, showToast } = useApp();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(candidateProfile.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = candidateProfile.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    showToast(tr(dict.contact.copiedToast, locale));
    trackEvent("click_copy_email", { email: candidateProfile.email });
    window.setTimeout(() => setCopied(false), 2200);
  }

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.trim().length < 2) {
      errors.name = tr(dict.contact.errName, locale);
    }
    if (!emailRegex.test(email.trim())) {
      errors.email = tr(dict.contact.errEmail, locale);
    }
    if (message.trim().length < 10) {
      errors.message = tr(dict.contact.errMessage, locale);
    }
    return errors;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website: honeypot,
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }
      setStatus("sent");
      showToast(tr(dict.contact.successToast, locale));
      trackEvent("submit_contact_form", { source: "contact_section", locale });
      setName("");
      setEmail("");
      setMessage("");
      setFieldErrors({});
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Request failed");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-28"
    >
      <BlurFade inView className="mx-auto max-w-2xl text-center">
        <h2
          id="contact-heading"
          className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          {tr(dict.contact.headingFirst, locale)}{" "}
          <span className="text-[#0EA5E9]">
            {tr(dict.contact.headingSecond, locale)}
          </span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
          {tr(dict.contact.subtitle, locale)}
        </p>
      </BlurFade>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <BlurFade inView delay={0.05} className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h3 className="text-xl font-bold text-[#F8FAFC]">
              {tr(dict.contact.infoTitle, locale)}
            </h3>

            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#38BDF8]"
                >
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#94A3B8]">
                    {tr(dict.contact.emailLabel, locale)}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-[#F8FAFC]">
                    {candidateProfile.email}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`${tr(dict.contact.copyEmail, locale)} ${candidateProfile.email}`}
                    className={cn(
                      "mt-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors",
                      copied
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                        : "border-[#0EA5E9]/35 bg-[#0EA5E9]/[0.1] text-[#38BDF8] hover:bg-[#0EA5E9] hover:text-[#050814]"
                    )}
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copied
                        ? tr(dict.contact.copiedEmail, locale)
                        : tr(dict.contact.copyEmail, locale)}
                    </span>
                  </button>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#38BDF8]"
                >
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">
                    {tr(dict.contact.locationLabel, locale)}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                    {tr(dict.contact.locationValue, locale)}
                  </p>
                </div>
              </li>

              <li className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#38BDF8]"
                >
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">
                    {tr(dict.contact.phoneLabel, locale)}
                  </p>
                  <a
                    href={candidateProfile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex min-h-[36px] items-center text-sm font-semibold text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
                  >
                    {candidateProfile.phoneDisplay}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="mt-10 border-t border-[var(--border-subtle)] pt-7">
            <h4 className="text-sm font-semibold text-[#F8FAFC]">
              {tr(dict.contact.connectTitle, locale)}
            </h4>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={candidateProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.12] bg-[var(--bg-glass-surface)] px-5 py-2 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:text-[#38BDF8]"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
              </a>

              <a
                href={candidateProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.12] bg-[var(--bg-glass-surface)] px-5 py-2 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:text-[#38BDF8]"
              >
                <Linkedin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </BlurFade>

        <BlurFade inView delay={0.1} className="lg:col-span-7">
          <SpotlightCard className="p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#F8FAFC]">
              {tr(dict.contact.formTitle, locale)}
            </h3>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#E2E8F0]"
                >
                  {tr(dict.contact.nameLabel, locale)}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder={tr(dict.contact.namePlaceholder, locale)}
                  className={cn(
                    "mt-2 min-h-[46px] w-full rounded-xl border bg-[var(--bg-input)] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none",
                    fieldErrors.name
                      ? "border-red-400/70 focus:border-red-400"
                      : "border-[var(--border-subtle)] focus:border-[#0EA5E9]"
                  )}
                />
                {fieldErrors.name ? (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.name}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#E2E8F0]"
                >
                  {tr(dict.contact.emailFieldLabel, locale)}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder={tr(dict.contact.emailPlaceholder, locale)}
                  className={cn(
                    "mt-2 min-h-[46px] w-full rounded-xl border bg-[var(--bg-input)] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none",
                    fieldErrors.email
                      ? "border-red-400/70 focus:border-red-400"
                      : "border-[var(--border-subtle)] focus:border-[#0EA5E9]"
                  )}
                />
                {fieldErrors.email ? (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.email}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#E2E8F0]"
                >
                  {tr(dict.contact.messageLabel, locale)}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message)
                      setFieldErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder={tr(dict.contact.messagePlaceholder, locale)}
                  className={cn(
                    "mt-2 w-full rounded-xl border bg-[var(--bg-input)] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none",
                    fieldErrors.message
                      ? "border-red-400/70 focus:border-red-400"
                      : "border-[var(--border-subtle)] focus:border-[#0EA5E9]"
                  )}
                />
                {fieldErrors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.message}</span>
                  </p>
                ) : null}
              </div>

              {serverError ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              ) : null}

              {status === "sent" ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tr(dict.contact.successBanner, locale)}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(
                  "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-200 active:scale-[0.99]",
                  status === "sent"
                    ? "bg-emerald-500 text-[#050814]"
                    : "bg-[#0EA5E9] text-[#050814] shadow-[0_0_20px_rgba(14,165,233,0.22)] hover:bg-[#38BDF8] disabled:opacity-60"
                )}
              >
                <span>
                  {status === "sending"
                    ? tr(dict.contact.submitSending, locale)
                    : status === "sent"
                    ? tr(dict.contact.submitSent, locale)
                    : tr(dict.contact.submitIdle, locale)}
                </span>
                {status === "sent" ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </form>
          </SpotlightCard>
        </BlurFade>
      </div>
    </section>
  );
}
