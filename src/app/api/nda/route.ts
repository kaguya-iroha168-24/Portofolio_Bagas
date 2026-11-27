import { NextRequest, NextResponse } from "next/server";
import { getProjectBySlug } from "@content/projects";
import {
  createNdaToken,
  NDA_COOKIE_NAME,
  verifyNdaCode,
} from "@/lib/nda-auth.server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const slug = String(body.slug ?? "").trim();
    const code = String(body.code ?? "").trim();

    const project = getProjectBySlug(slug);
    if (!project || !project.ndaProtected) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    if (!verifyNdaCode(code)) {
      return NextResponse.json({ error: "Invalid access code" }, { status: 401 });
    }

    const token = createNdaToken(slug);
    const response = NextResponse.json({ ok: true }, { status: 200 });
    response.cookies.set(NDA_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
