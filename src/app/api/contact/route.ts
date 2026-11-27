import { NextRequest, NextResponse } from "next/server";
import { candidateProfile } from "@content/profile";

const rateBucket = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || entry.resetAt < now) {
    rateBucket.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 10) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan. Coba lagi beberapa menit lagi." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const company = String(body.company ?? "").trim();
    const message = String(body.message ?? "").trim();
    const website = String(body.website ?? "").trim();

    // Anti-spam honeypot: silently accept without forwarding
    if (website.length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.length < 2 || !emailRegex.test(email) || message.length < 10) {
      return NextResponse.json(
        { error: "Pastikan nama, alamat email valid, dan pesan minimal 10 karakter." },
        { status: 400 }
      );
    }

    if (name.length > 120 || email.length > 160 || message.length > 3000) {
      return NextResponse.json(
        { error: "Input melebihi batas panjang yang diizinkan." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || candidateProfile.email;

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${name}${company ? ` (${company})` : ""}`,
          text: `From: ${name} <${email}>\nCompany/Role: ${company || "-"}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { error: "Layanan email sedang sibuk. Silakan salin alamat email langsung." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "resend" }, { status: 200 });
    }

    // Local / Demo mode without RESEND_API_KEY
    console.info("[portfolio-contact]", {
      receivedAt: new Date().toISOString(),
      name,
      email,
      company: company || "(not provided)",
      messageLength: message.length,
    });

    return NextResponse.json({ ok: true, mode: "local" }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
