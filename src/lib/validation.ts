import { z } from "zod";

export const ALLOWED_AVATAR_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
] as const;

export const MAX_AVATAR_BYTES = 5 * 1024 * 1024; // 5 MB

export const contactFormSchema = z.object({
  senderName: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
  senderEmail: z
    .string()
    .trim()
    .email("Masukkan alamat email yang valid."),
  message: z
    .string()
    .trim()
    .min(5, "Pesan minimal 5 karakter.")
    .max(2000, "Pesan maksimal 2000 karakter."),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const guestbookFormSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(60, "Nama maksimal 60 karakter."),
  message: z
    .string()
    .trim()
    .min(2, "Komentar minimal 2 karakter.")
    .max(500, "Komentar maksimal 500 karakter."),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type GuestbookFormValues = z.infer<typeof guestbookFormSchema>;

export function validateAvatarFile(file: File): { valid: true } | { valid: false; error: string } {
  if (
    !ALLOWED_AVATAR_MIME_TYPES.includes(
      file.type as (typeof ALLOWED_AVATAR_MIME_TYPES)[number]
    )
  ) {
    return {
      valid: false,
      error: "Format foto harus PNG, JPG, atau WebP.",
    };
  }
  if (file.size > MAX_AVATAR_BYTES) {
    return {
      valid: false,
      error: "Ukuran foto maksimal 5 MB.",
    };
  }
  return { valid: true };
}
