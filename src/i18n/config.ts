export const locales = ["en", "sl"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeStorageKey = "ALM_LOCALE";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
