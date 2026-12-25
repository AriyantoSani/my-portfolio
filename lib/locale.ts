export const locales = ["en", "id"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | null): value is Locale {
  return value !== null && locales.includes(value as Locale);
}
