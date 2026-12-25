"use client";

import { useLocale } from "./LocaleProvider";

export function LocalizedText({ en, id }: { en: string; id: string }) {
  const { locale } = useLocale();
  return <>{locale === "id" ? id : en}</>;
}
