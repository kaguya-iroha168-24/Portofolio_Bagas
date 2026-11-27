import { cookies } from "next/headers";
import type { Locale } from "@content/types";

export const LOCALE_COOKIE = "bp_locale";

export async function getServerLocale(): Promise<Locale> {
  const store = await cookies();
  const val = store.get(LOCALE_COOKIE)?.value;
  return val === "en" ? "en" : "id";
}
