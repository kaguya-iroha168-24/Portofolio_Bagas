import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  ImagePlus,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MessageSquare,
  Pin,
  Send,
  User,
  Video,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import {
  contactFormSchema,
  guestbookFormSchema,
  validateAvatarFile,
  type ContactFormValues,
  type GuestbookFormValues,
} from "@/lib/validation";
import { submitContactMessage } from "@/lib/supabase";
import { formatRelativeTimeId } from "@/lib/formatters";
import { useGuestbook } from "@/hooks/useGuestbook";
import { cn } from "@/lib/cn";

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  tiktok: Video,
};

/**
 * Act 7: Split Contact Form + Find Me Social Hub + Live Guestbook with Avatar Upload (<= 5MB)
 * PRDPortofolio.md §5 Act 7
 */
export function ContactGuestbook() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const guestbook = useGuestbook();

  // Contact Form (React Hook Form + Zod)
  const contactForm = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { senderName: "", senderEmail: "", message: "", website: "" },
  });

  // Guestbook Form (React Hook Form + Zod)
  const commentForm = useForm<GuestbookFormValues>({
    resolver: zodResolver(guestbookFormSchema),
    defaultValues: { authorName: "", message: "", website: "" },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.owner.email);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopiedEmail(true);
    toast.success("Email disalin ke clipboard!");
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const onSubmitContact = async (values: ContactFormValues) => {
    if (values.website) return; // Honeypot trap
    try {
      await submitContactMessage({
        senderName: values.senderName,
        senderEmail: values.senderEmail,
        message: values.message,
      });
      toast.success("Pesan berhasil terkirim! Terima kasih telah menghubungi.");
      contactForm.reset();
    } catch {
      toast.error("Gagal mengirim pesan. Silakan coba lagi.");
    }
  };

  const handlePickAvatar = (file: File | null) => {
    setAvatarError(null);
    if (!file) {
      setAvatarFile(null);
      setAvatarPreview(null);
      return;
    }
    const check = validateAvatarFile(file);
    if (!check.valid) {
      setAvatarError(check.error);
      toast.error(check.error);
      return;
    }
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => setAvatarPreview(String(reader.result));
    reader.readAsDataURL(file);
  };

  const onSubmitComment = async (values: GuestbookFormValues) => {
    if (values.website) return; // Honeypot trap
    try {
      await guestbook.addComment({
        authorName: values.authorName,
        message: values.message,
        avatarFile,
      });
      toast.success("Komentar Anda telah dipublikasikan di Guestbook!");
      commentForm.reset();
      setAvatarFile(null);
      setAvatarPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal mengirim komentar.");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#2C67ED]">
            GET IN TOUCH &amp; GUESTBOOK
          </span>
          <h2
            id="contact-heading"
            className="mt-2 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-extrabold tracking-tight text-zinc-950"
          >
            Hubungi Saya &amp;{" "}
            <span className="font-editorial-serif font-normal text-[#2C67ED]">
              Buku Tamu
            </span>
          </h2>
          <p className="mt-2 text-sm text-zinc-600 sm:text-base">
            Ada yang mau didiskusikan? Langsung kirim pesan atau tinggalkan jejak di live
            guestbook!
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column (5 cols): Hubungi Saya Form + FIND ME Social Hub */}
          <div className="space-y-6 lg:col-span-5">
            {/* Contact Card */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-zinc-950">Hubungi Saya</h3>
                  <p className="mt-1 text-xs text-zinc-600">
                    Ada yang mau didiskusikan? Langsung kirim pesan aja ya!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1 font-mono text-xs font-semibold text-zinc-700 transition-colors hover:border-[#2C67ED] hover:text-[#2C67ED]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? "Tersalin!" : "Copy Email"}</span>
                </button>
              </div>

              <form
                onSubmit={contactForm.handleSubmit(onSubmitContact)}
                noValidate
                className="mt-6 space-y-4"
              >
                {/* Honeypot Anti-Spam */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  {...contactForm.register("website")}
                />

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Nama Anda
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                    />
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Nama lengkap atau perusahaan"
                      className={cn(
                        "min-h-[46px] w-full rounded-xl border bg-zinc-50 py-2.5 pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:bg-white focus:outline-none",
                        contactForm.formState.errors.senderName
                          ? "border-rose-500"
                          : "border-zinc-200 focus:border-[#2C67ED]"
                      )}
                      {...contactForm.register("senderName")}
                    />
                  </div>
                  {contactForm.formState.errors.senderName ? (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {contactForm.formState.errors.senderName.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Email Anda
                  </label>
                  <div className="relative mt-1.5">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                    />
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="nama@perusahaan.com"
                      className={cn(
                        "min-h-[46px] w-full rounded-xl border bg-zinc-50 py-2.5 pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:bg-white focus:outline-none",
                        contactForm.formState.errors.senderEmail
                          ? "border-rose-500"
                          : "border-zinc-200 focus:border-[#2C67ED]"
                      )}
                      {...contactForm.register("senderEmail")}
                    />
                  </div>
                  {contactForm.formState.errors.senderEmail ? (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {contactForm.formState.errors.senderEmail.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Pesan Anda
                  </label>
                  <div className="relative mt-1.5">
                    <MessageSquare
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-zinc-400"
                    />
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Ceritakan posisi, kebutuhan proyek, atau jadwal diskusi..."
                      className={cn(
                        "w-full rounded-xl border bg-zinc-50 py-2.5 pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:bg-white focus:outline-none",
                        contactForm.formState.errors.message
                          ? "border-rose-500"
                          : "border-zinc-200 focus:border-[#2C67ED]"
                      )}
                      {...contactForm.register("message")}
                    />
                  </div>
                  {contactForm.formState.errors.message ? (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {contactForm.formState.errors.message.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={contactForm.formState.isSubmitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2C67ED] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(44,103,237,0.3)] transition-colors hover:bg-[#1D4ED8] disabled:opacity-60"
                >
                  {contactForm.formState.isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {contactForm.formState.isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                  </span>
                </button>
              </form>
            </div>

            {/* FIND ME Full-Width Social Row Cards (Ref 3) */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2C67ED]">
                  FIND ME
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  {PORTFOLIO_CONFIG.owner.email}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {PORTFOLIO_CONFIG.socials.map((soc) => {
                  const Icon = SOCIAL_ICON_MAP[soc.id];
                  return (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[54px] items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50/70 px-4 py-3 transition-all hover:border-[#2C67ED]/50 hover:bg-white hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          style={{
                            backgroundColor: `${soc.accent}18`,
                            color: soc.id === "github" ? "#18181B" : soc.accent,
                          }}
                          className="grid h-10 w-10 place-items-center rounded-xl"
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-zinc-950">{soc.name}</p>
                          <p className="font-mono text-xs text-zinc-500">{soc.handle}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2C67ED]"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Live Guestbook (Komentar) */}
          {PORTFOLIO_CONFIG.enableLiveGuestbook ? (
            <div className="flex flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-zinc-950">
                    Komentar{" "}
                    <span className="font-mono text-base font-bold text-[#2C67ED]">
                      ({guestbook.total})
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-600">
                    Tinggalkan kesan, kritik membangun, atau sapaan Anda secara live.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Live Guestbook
                </span>
              </div>

              {/* Form Tulis Komentar */}
              <form
                onSubmit={commentForm.handleSubmit(onSubmitComment)}
                noValidate
                className="mt-5 space-y-3.5 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4"
              >
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  {...commentForm.register("website")}
                />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guestbook-name"
                      className="block text-xs font-semibold text-zinc-700"
                    >
                      Nama
                    </label>
                    <input
                      id="guestbook-name"
                      type="text"
                      placeholder="Nama Anda"
                      className={cn(
                        "mt-1 min-h-[42px] w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none",
                        commentForm.formState.errors.authorName
                          ? "border-rose-500"
                          : "border-zinc-200 focus:border-[#2C67ED]"
                      )}
                      {...commentForm.register("authorName")}
                    />
                    {commentForm.formState.errors.authorName ? (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {commentForm.formState.errors.authorName.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Avatar Upload (PNG/JPG/WebP <= 5MB) */}
                  <div>
                    <span className="block text-xs font-semibold text-zinc-700">
                      Foto Profil (Opsional, maks. 5MB)
                    </span>
                    <div className="mt-1 flex items-center gap-2.5">
                      <input
                        ref={fileInputRef}
                        id="guestbook-avatar"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handlePickAvatar(e.target.files?.[0] ?? null)}
                        className="sr-only"
                      />
                      <label
                        htmlFor="guestbook-avatar"
                        className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#2C67ED] hover:text-[#2C67ED]"
                      >
                        <ImagePlus className="h-4 w-4" aria-hidden="true" />
                        <span className="truncate">
                          {avatarFile ? avatarFile.name : "Pilih PNG / JPG / WebP"}
                        </span>
                      </label>
                      {avatarPreview ? (
                        <div className="relative h-10 w-10 shrink-0">
                          <img
                            src={avatarPreview}
                            alt="Pratinjau avatar"
                            className="h-10 w-10 rounded-full border border-zinc-200 object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handlePickAvatar(null)}
                            aria-label="Hapus foto profil"
                            className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-zinc-900 text-white"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      ) : null}
                    </div>
                    {avatarError ? (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {avatarError}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guestbook-message"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Tulis Komentar
                  </label>
                  <textarea
                    id="guestbook-message"
                    rows={3}
                    placeholder="Tulis kesan atau sapaan Anda di sini..."
                    className={cn(
                      "mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none",
                      commentForm.formState.errors.message
                        ? "border-rose-500"
                        : "border-zinc-200 focus:border-[#2C67ED]"
                    )}
                    {...commentForm.register("message")}
                  />
                  {commentForm.formState.errors.message ? (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {commentForm.formState.errors.message.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={guestbook.submitting}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#2C67ED] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-60"
                  >
                    {guestbook.submitting ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{guestbook.submitting ? "Mengirim..." : "Kirim Komentar"}</span>
                  </button>
                </div>
              </form>

              {/* Scrollable Comment Feed (max-h-[520px]) */}
              <div className="mt-6 max-h-[520px] flex-1 space-y-3 overflow-y-auto pr-1">
                {guestbook.loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="h-24 animate-pulse rounded-2xl border border-zinc-100 bg-zinc-50"
                      />
                    ))}
                  </div>
                ) : guestbook.comments.length === 0 ? (
                  <p className="py-8 text-center text-sm text-zinc-500">
                    Belum ada komentar. Jadilah yang pertama menulis!
                  </p>
                ) : (
                  guestbook.comments.map((comment) => {
                    const initials = comment.author_name
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0]?.toUpperCase() ?? "")
                      .join("");
                    return (
                      <article
                        key={comment.id}
                        className="rounded-2xl border border-zinc-200/80 bg-zinc-50/60 p-4 transition-colors hover:border-zinc-300"
                      >
                        <div className="flex items-start gap-3.5">
                          {comment.avatar_url ? (
                            <img
                              src={comment.avatar_url}
                              alt={`Avatar ${comment.author_name}`}
                              loading="lazy"
                              className="h-10 w-10 shrink-0 rounded-full border border-zinc-200 object-cover"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2C67ED]/12 font-mono text-xs font-extrabold text-[#1D4ED8]"
                            >
                              {initials || "G"}
                            </span>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <h4 className="text-sm font-bold text-zinc-950">
                                  {comment.author_name}
                                </h4>
                                {comment.is_pinned ? (
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#2C67ED]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8]">
                                    <Pin className="h-2.5 w-2.5" aria-hidden="true" />
                                    Pinned
                                  </span>
                                ) : null}
                              </div>
                              <time
                                dateTime={comment.created_at}
                                className="font-mono text-[11px] text-zinc-500"
                              >
                                {formatRelativeTimeId(comment.created_at)}
                              </time>
                            </div>
                            {/* Strictly plain React text node — anti-XSS */}
                            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 break-words">
                              {comment.message}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>

              {guestbook.hasMore ? (
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => void guestbook.loadMore()}
                    disabled={guestbook.loadingMore}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#2C67ED] hover:text-[#2C67ED]"
                  >
                    {guestbook.loadingMore ? "Memuat..." : "Lihat komentar lainnya"}
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
