"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { candidateProfile } from "@content/profile";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { BlurFade } from "@/components/magicui/blur-fade";
import { trackEvent } from "@/lib/analytics";

/**
 * PRD v2.0 S7 — Contact Me Section (Clean 2-Column Split)
 * - Centered Two-Tone Heading: "Contact Me"
 * - Left: Contact Information (Email w/ 1-click Copy + Toast, Phone/WA, Location) + Connect With Me (LinkedIn & GitHub priority)
 * - Right: Dark Card "Send a Message" with EXACT 3 clean inputs on #060A14 + full-width cyan pill "Send Message"
 */
export function ContactSection() {
  const { showToast } = useApp();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
    showToast("Email berhasil disalin!");
    trackEvent("click_copy_email", { email: candidateProfile.email });
    window.setTimeout(() => setCopied(false), 2200);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.trim().length < 2 || !emailRegex.test(email.trim()) || message.trim().length < 10) {
      setErrorMsg("Mohon isi nama, email yang valid, dan pesan minimal 10 karakter.");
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
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengirim pesan.");
      }
      setStatus("sent");
      showToast("Pesan terkirim! Terima kasih telah menghubungi.");
      trackEvent("submit_contact_form", { source: "contact_section" });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Gagal mengirim pesan.");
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
          Contact <span className="text-[#0EA5E9]">Me</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
          Terbuka untuk peluang kerja, magang, maupun kolaborasi proyek. Silakan kirim
          pesan dan saya akan merespons secepat mungkin.
        </p>
      </BlurFade>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Contact Information + Connect With Me */}
        <BlurFade inView delay={0.05} className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h3 className="text-xl font-bold text-[#F8FAFC]">
              Contact Information
            </h3>

            <ul className="mt-6 space-y-5">
              {/* 1. Email with 1-click Copy */}
              <li className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#0EA5E9]"
                >
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#94A3B8]">Email</p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Salin Email ${candidateProfile.email}`}
                    className="group mt-0.5 inline-flex min-h-[36px] items-center gap-2 text-left text-sm font-semibold text-[#F8FAFC] transition-colors hover:text-[#0EA5E9]"
                  >
                    <span className="truncate">{candidateProfile.email}</span>
                    {copied ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy
                        className="h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#0EA5E9]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </li>

              {/* 2. Phone / WhatsApp */}
              <li className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#0EA5E9]"
                >
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">Phone / WhatsApp</p>
                  <a
                    href={candidateProfile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex min-h-[36px] items-center text-sm font-semibold text-[#F8FAFC] transition-colors hover:text-[#0EA5E9]"
                  >
                    {candidateProfile.phoneDisplay}
                  </a>
                </div>
              </li>

              {/* 3. Location */}
              <li className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#0EA5E9]"
                >
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">Location</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                    Jakarta, Indonesia
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Connect With Me (LinkedIn & GitHub Priority) */}
          <div className="mt-10 border-t border-white/[0.08] pt-7">
            <h4 className="text-sm font-semibold text-[#F8FAFC]">Connect With Me</h4>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={candidateProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Bagas Pratama"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.08] bg-[#0C1220] text-[#CBD5E1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9]"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={candidateProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Bagas Pratama"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.08] bg-[#0C1220] text-[#CBD5E1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9]"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={candidateProfile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Bagas Pratama"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.08] bg-[#0C1220] text-[#CBD5E1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </BlurFade>

        {/* Right Column: Dark Card "Send a Message" (Exact 3 Inputs on #060A14) */}
        <BlurFade inView delay={0.1} className="lg:col-span-7">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0C1220] p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#F8FAFC]">Send a Message</h3>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Anti-spam honeypot */}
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
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda / Perusahaan"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-white/[0.08] bg-[#060A14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#0EA5E9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#E2E8F0]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@perusahaan.com"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-white/[0.08] bg-[#060A14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#0EA5E9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#E2E8F0]"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan posisi atau proyek yang ingin didiskusikan..."
                  className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#060A14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#0EA5E9] focus:outline-none"
                />
              </div>

              {status === "error" && errorMsg ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              ) : null}

              {status === "sent" ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Terima kasih! Pesan Anda telah diterima dan saya akan membalas secepat mungkin.
                  </span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(
                  "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-200 active:scale-[0.99]",
                  status === "sent"
                    ? "bg-emerald-500 text-[#050811]"
                    : "bg-[#0EA5E9] text-[#050811] hover:bg-[#38BDF8] disabled:opacity-60"
                )}
              >
                <span>
                  {status === "sending"
                    ? "Mengirim..."
                    : status === "sent"
                    ? "Pesan Terkirim"
                    : "Send Message"}
                </span>
                {status === "sent" ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </form>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
