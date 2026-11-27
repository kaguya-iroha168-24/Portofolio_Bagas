import { NextRequest, NextResponse } from "next/server";
import { candidateProfile } from "@content/profile";
import type { Locale } from "@content/types";
import { buildCvPdf } from "@/lib/pdf-builder.server";

export async function GET(request: NextRequest) {
  const langParam = request.nextUrl.searchParams.get("lang");
  const locale: Locale = langParam === "en" ? "en" : "id";

  const bytes = await buildCvPdf(locale);

  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${candidateProfile.cvFileName}"`,
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=3600",
    },
  });
}
