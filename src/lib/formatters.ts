/**
 * Format timestamp relatif Bahasa Indonesia ("Baru saja", "2 jam lalu", "4 hari lalu")
 * PRDPortofolio.md §5 Act 7 & §7.4
 */
export function formatRelativeTimeId(isoDate: string, nowMs: number = Date.now()): string {
  const dateMs = new Date(isoDate).getTime();
  if (Number.isNaN(dateMs)) return "Baru saja";

  const diffSec = Math.max(0, Math.floor((nowMs - dateMs) / 1000));
  if (diffSec < 45) return "Baru saja";

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;

  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay} hari lalu`;

  const diffMonth = Math.floor(diffDay / 30);
  if (diffMonth < 12) return `${diffMonth} bulan lalu`;

  const diffYear = Math.floor(diffMonth / 12);
  return `${diffYear} tahun lalu`;
}

/**
 * Sanitasi murni teks input pengguna (mencegah whitespace berlebih & control chars)
 */
export function sanitizePlainText(input: string): string {
  const cleaned = Array.from(input)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127);
    })
    .join("");
  return cleaned.replace(/\s+/g, " ").trim();
}
