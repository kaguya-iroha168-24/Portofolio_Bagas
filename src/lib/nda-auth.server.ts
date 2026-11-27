import crypto from "node:crypto";
import { cookies } from "next/headers";

const NDA_COOKIE_NAME = "bp_nda_session";

function getNdaSecret(): string {
  return process.env.NDA_SESSION_SECRET || "bagas-portfolio-nda-hmac-v1-local";
}

export function getExpectedNdaCode(): string {
  return (process.env.NDA_ACCESS_CODE || "HRD-2026").trim().toUpperCase();
}

export function createNdaToken(slug: string): string {
  const payload = `${slug}:${getExpectedNdaCode()}`;
  return crypto
    .createHmac("sha256", getNdaSecret())
    .update(payload)
    .digest("hex");
}

export function verifyNdaCode(submitted: string): boolean {
  const normalized = submitted.trim().toUpperCase();
  const expected = getExpectedNdaCode();
  const a = Buffer.from(normalized);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isNdaUnlockedOnServer(slug: string): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(NDA_COOKIE_NAME)?.value;
  if (!token) return false;

  const expectedToken = createNdaToken(slug);
  const a = Buffer.from(token);
  const b = Buffer.from(expectedToken);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export { NDA_COOKIE_NAME };
