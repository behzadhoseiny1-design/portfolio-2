import { cookies } from "next/headers";
import { isLocale, type Locale } from "@/data/i18n";

export const LOCALE_COOKIE = "portfolio-locale";

export function getCookieLocale(cookieHeader: string): Locale {
  const localeCookie = cookieHeader
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${LOCALE_COOKIE}=`));
  const value = localeCookie?.slice(LOCALE_COOKIE.length + 1);
  return isLocale(value) ? value : "fa";
}

export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : "fa";
}
