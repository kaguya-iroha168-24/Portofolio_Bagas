import { describe, expect, it } from "vitest";
import { formatRelativeTimeId, sanitizePlainText } from "@/lib/formatters";
import {
  contactFormSchema,
  guestbookFormSchema,
  MAX_AVATAR_BYTES,
  validateAvatarFile,
} from "@/lib/validation";

describe("formatRelativeTimeId", () => {
  const now = new Date("2026-11-29T12:00:00.000Z").getTime();

  it("formats seconds, minutes, hours, days, months, and years in Indonesian", () => {
    expect(formatRelativeTimeId("2026-11-29T11:59:40.000Z", now)).toBe("Baru saja");
    expect(formatRelativeTimeId("2026-11-29T11:45:00.000Z", now)).toBe("15 menit lalu");
    expect(formatRelativeTimeId("2026-11-29T09:00:00.000Z", now)).toBe("3 jam lalu");
    expect(formatRelativeTimeId("2026-11-25T12:00:00.000Z", now)).toBe("4 hari lalu");
    expect(formatRelativeTimeId("2026-08-29T12:00:00.000Z", now)).toBe("3 bulan lalu");
    expect(formatRelativeTimeId("2024-11-29T12:00:00.000Z", now)).toBe("2 tahun lalu");
    expect(formatRelativeTimeId("invalid-date", now)).toBe("Baru saja");
  });
});

describe("sanitizePlainText", () => {
  it("strips control characters and normalizes excess whitespace", () => {
    expect(sanitizePlainText("  Halo\u0000   dunia\t\n  portofolio!  ")).toBe(
      "Halo dunia portofolio!"
    );
  });
});

describe("Zod validation schemas & avatar file guard", () => {
  it("validates contactFormSchema correctly", () => {
    expect(
      contactFormSchema.safeParse({
        senderName: "Budi Santoso",
        senderEmail: "budi@perusahaan.id",
        message: "Tertarik diskusi posisi Senior Frontend Engineer.",
        website: "",
      }).success
    ).toBe(true);

    expect(
      contactFormSchema.safeParse({
        senderName: "A",
        senderEmail: "not-an-email",
        message: "Hi",
      }).success
    ).toBe(false);
  });

  it("validates guestbookFormSchema and honeypot field", () => {
    expect(
      guestbookFormSchema.safeParse({
        authorName: "Rina",
        message: "Portofolio keren sekali!",
        website: "",
      }).success
    ).toBe(true);

    expect(
      guestbookFormSchema.safeParse({
        authorName: "Bot",
        message: "Spam link",
        website: "https://spam.example",
      }).success
    ).toBe(false);
  });

  it("enforces MIME type and 5MB size cap for avatars", () => {
    const validWebp = new File(["img"], "avatar.webp", { type: "image/webp" });
    expect(validateAvatarFile(validWebp)).toEqual({ valid: true });

    const invalidSvg = new File(["<svg/>"], "evil.svg", { type: "image/svg+xml" });
    expect(validateAvatarFile(invalidSvg).valid).toBe(false);

    const oversized = new File([new Uint8Array(MAX_AVATAR_BYTES + 1)], "huge.png", {
      type: "image/png",
    });
    expect(validateAvatarFile(oversized).valid).toBe(false);
  });
});
