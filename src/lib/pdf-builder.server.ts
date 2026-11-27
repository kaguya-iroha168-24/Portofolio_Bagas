import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { candidateProfile } from "@content/profile";
import { getFeaturedProjects } from "@content/projects";
import { testimonials } from "@content/testimonials";
import type { Locale } from "@content/types";

/**
 * Normalizes typography symbols outside WinAnsi so pdf-lib built-in Helvetica
 * embeds 100% selectable ATS-friendly text with zero encoding exceptions.
 */
function toWinAnsi(input: string): string {
  return input
    .replaceAll("→", "->")
    .replaceAll("←", "<-")
    .replaceAll("×", "x")
    .replaceAll("–", "-")
    .replaceAll("—", "-")
    .replaceAll("·", "|")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("’", "'")
    .replaceAll("≥", ">=")
    .replaceAll("≤", "<=")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = toWinAnsi(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

class DocCursor {
  doc: PDFDocument;
  page: PDFPage;
  y: number;
  width: number;
  height: number;
  margin: number;
  fontRegular: PDFFont;
  fontBold: PDFFont;

  constructor(
    doc: PDFDocument,
    fontRegular: PDFFont,
    fontBold: PDFFont
  ) {
    this.doc = doc;
    this.fontRegular = fontRegular;
    this.fontBold = fontBold;
    this.width = 595.28; // A4 pt
    this.height = 841.89;
    this.margin = 46;
    this.page = doc.addPage([this.width, this.height]);
    this.y = this.height - this.margin;
  }

  get contentWidth() {
    return this.width - this.margin * 2;
  }

  ensureSpace(needed: number) {
    if (this.y - needed < this.margin) {
      this.page = this.doc.addPage([this.width, this.height]);
      this.y = this.height - this.margin;
    }
  }

  drawTextLines(
    text: string,
    opts: {
      size?: number;
      bold?: boolean;
      color?: ReturnType<typeof rgb>;
      indent?: number;
      lineGap?: number;
    } = {}
  ) {
    const size = opts.size ?? 10;
    const font = opts.bold ? this.fontBold : this.fontRegular;
    const color = opts.color ?? rgb(0.1, 0.1, 0.12);
    const indent = opts.indent ?? 0;
    const lineHeight = size + (opts.lineGap ?? 4.2);

    const lines = wrapText(text, font, size, this.contentWidth - indent);
    for (const line of lines) {
      this.ensureSpace(lineHeight + 2);
      this.page.drawText(line, {
        x: this.margin + indent,
        y: this.y - size,
        size,
        font,
        color,
      });
      this.y -= lineHeight;
    }
  }

  drawSectionHeader(title: string) {
    this.y -= 8;
    this.ensureSpace(26);
    this.page.drawText(toWinAnsi(title.toUpperCase()), {
      x: this.margin,
      y: this.y - 9.5,
      size: 9.5,
      font: this.fontBold,
      color: rgb(0.145, 0.388, 0.922), // Cobalt #2563EB
    });
    this.y -= 13;
    this.page.drawLine({
      start: { x: this.margin, y: this.y },
      end: { x: this.width - this.margin, y: this.y },
      thickness: 0.75,
      color: rgb(0.85, 0.86, 0.89),
    });
    this.y -= 8;
  }
}

export async function buildCvPdf(locale: Locale): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${candidateProfile.fullName} — Curriculum Vitae`);
  doc.setAuthor(candidateProfile.fullName);
  doc.setSubject(toWinAnsi(candidateProfile.headline[locale]));
  doc.setCreator("Bagas Career Portfolio Web Platform");

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const cursor = new DocCursor(doc, fontRegular, fontBold);

  // Header
  cursor.drawTextLines(candidateProfile.fullName, {
    size: 20,
    bold: true,
    color: rgb(0.04, 0.04, 0.05),
    lineGap: 5,
  });
  cursor.drawTextLines(candidateProfile.headline[locale], {
    size: 11,
    bold: true,
    color: rgb(0.145, 0.388, 0.922),
    lineGap: 5,
  });
  cursor.drawTextLines(
    `${candidateProfile.location[locale]}  |  ${candidateProfile.email}  |  ${candidateProfile.phoneDisplay}  |  ${candidateProfile.domain}`,
    { size: 9, color: rgb(0.32, 0.36, 0.43), lineGap: 4 }
  );
  cursor.drawTextLines(
    `LinkedIn: ${candidateProfile.linkedinUrl}  |  GitHub: ${candidateProfile.githubUrl}`,
    { size: 8.8, color: rgb(0.32, 0.36, 0.43), lineGap: 4 }
  );

  // Professional Summary
  cursor.drawSectionHeader(
    locale === "id" ? "Ringkasan Profesional" : "Professional Summary"
  );
  cursor.drawTextLines(candidateProfile.credibilityLine[locale], {
    size: 10,
    bold: true,
    lineGap: 4,
  });
  cursor.y -= 2;
  cursor.drawTextLines(candidateProfile.aboutNarrative[locale], {
    size: 9.6,
    color: rgb(0.18, 0.2, 0.24),
    lineGap: 4,
  });

  // Experience
  cursor.drawSectionHeader(
    locale === "id" ? "Pengalaman Kerja" : "Work Experience"
  );
  for (const exp of candidateProfile.experience) {
    cursor.ensureSpace(48);
    cursor.drawTextLines(
      `${exp.role[locale]} — ${exp.company} (${exp.location}) | ${exp.period[locale]}`,
      { size: 10.2, bold: true, lineGap: 3.5 }
    );
    for (const ach of exp.achievements) {
      cursor.drawTextLines(`- ${ach[locale]}`, {
        size: 9.4,
        indent: 8,
        color: rgb(0.16, 0.18, 0.22),
        lineGap: 3.5,
      });
    }
    cursor.drawTextLines(`Stack: ${exp.stack.join(", ")}`, {
      size: 8.8,
      indent: 8,
      color: rgb(0.35, 0.4, 0.48),
      lineGap: 4,
    });
    cursor.y -= 5;
  }

  // Skills Matrix
  cursor.drawSectionHeader(
    locale === "id" ? "Keterampilan & Tech Stack" : "Skills & Tech Stack"
  );
  for (const group of candidateProfile.skills) {
    const joined = group.items.map((i) => i.name[locale]).join(" | ");
    cursor.drawTextLines(`${group.title[locale]}: ${joined}`, {
      size: 9.3,
      color: rgb(0.16, 0.18, 0.22),
      lineGap: 4,
    });
    cursor.y -= 2;
  }

  // Education
  cursor.drawSectionHeader(locale === "id" ? "Pendidikan" : "Education");
  for (const edu of candidateProfile.education) {
    cursor.drawTextLines(
      `${edu.institution} — ${edu.degree[locale]} (${edu.period})`,
      { size: 10, bold: true, lineGap: 3.5 }
    );
    cursor.drawTextLines(edu.highlights[locale], {
      size: 9.3,
      color: rgb(0.24, 0.27, 0.33),
      lineGap: 3.5,
    });
  }

  return doc.save();
}

export async function buildPortfolioOnePagerPdf(locale: Locale): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${candidateProfile.fullName} — Portfolio Summary`);
  doc.setAuthor(candidateProfile.fullName);
  doc.setSubject("HRD-Ready Career Portfolio One-Pager");

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const cursor = new DocCursor(doc, fontRegular, fontBold);

  // Header
  cursor.drawTextLines(
    locale === "id"
      ? `RINGKASAN PORTOFOLIO — ${candidateProfile.fullName.toUpperCase()}`
      : `PORTFOLIO SUMMARY — ${candidateProfile.fullName.toUpperCase()}`,
    { size: 17, bold: true, color: rgb(0.04, 0.04, 0.05), lineGap: 5 }
  );
  cursor.drawTextLines(candidateProfile.headline[locale], {
    size: 10.8,
    bold: true,
    color: rgb(0.145, 0.388, 0.922),
    lineGap: 4.5,
  });
  cursor.drawTextLines(
    `${candidateProfile.availabilityBadge[locale]} | ${candidateProfile.email} | ${candidateProfile.domain}`,
    { size: 9, color: rgb(0.32, 0.36, 0.43), lineGap: 4 }
  );

  // Executive Value Prop & Career Motivation
  cursor.drawSectionHeader(
    locale === "id" ? "Nilai Utama & Motivasi Karier" : "Value Proposition & Career Focus"
  );
  cursor.drawTextLines(candidateProfile.credibilityLine[locale], {
    size: 10,
    bold: true,
    lineGap: 4,
  });
  cursor.y -= 2;
  cursor.drawTextLines(candidateProfile.careerVision[locale], {
    size: 9.5,
    color: rgb(0.18, 0.2, 0.24),
    lineGap: 4,
  });

  // 4 Featured STAR Case Studies
  cursor.drawSectionHeader(
    locale === "id"
      ? "4 Studi Kasus Unggulan (Outcome-First)"
      : "4 Curated Case Studies (Outcome-First)"
  );

  for (const project of getFeaturedProjects()) {
    cursor.ensureSpace(68);
    const metricsStr = project.keyMetrics
      .map((m) => `${m.label[locale]}: ${m.value}`)
      .join("  |  ");
    cursor.drawTextLines(`${project.title[locale]} (${project.year})`, {
      size: 10.4,
      bold: true,
      lineGap: 3.5,
    });
    cursor.drawTextLines(
      `${project.role[locale]} | ${project.category} | Tools: ${project.tools.join(", ")}`,
      { size: 8.8, color: rgb(0.145, 0.388, 0.922), lineGap: 3.5 }
    );
    cursor.drawTextLines(project.summary[locale], {
      size: 9.4,
      color: rgb(0.18, 0.2, 0.24),
      lineGap: 3.5,
    });
    cursor.drawTextLines(`Key Results: ${metricsStr}`, {
      size: 9.2,
      bold: true,
      indent: 6,
      color: rgb(0.02, 0.47, 0.34),
      lineGap: 3.5,
    });
    cursor.drawTextLines(`Online Case Study: ${candidateProfile.domain}/projects/${project.slug}`, {
      size: 8.5,
      indent: 6,
      color: rgb(0.35, 0.4, 0.48),
      lineGap: 4,
    });
    cursor.y -= 5;
  }

  // Highlighted Testimonial
  cursor.drawSectionHeader(
    locale === "id" ? "Validasi Rekan Kerja & Atasan" : "Verified References"
  );
  for (const item of testimonials.slice(0, 2)) {
    cursor.drawTextLines(`"${item.quote[locale]}"`, {
      size: 9.2,
      color: rgb(0.18, 0.2, 0.24),
      lineGap: 3.5,
    });
    cursor.drawTextLines(
      `— ${item.name}, ${item.role[locale]} at ${item.company} (${item.linkedinUrl})`,
      { size: 8.8, bold: true, indent: 8, color: rgb(0.3, 0.34, 0.4), lineGap: 4 }
    );
    cursor.y -= 4;
  }

  return doc.save();
}
