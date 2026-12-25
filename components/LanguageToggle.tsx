"use client";

import { useLocale } from "./LocaleProvider";
import type { Locale } from "@/lib/locale";

const options: { locale: Locale; label: string }[] = [
  { locale: "en", label: "EN" },
  { locale: "id", label: "ID" },
];

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="focus-ring inline-flex h-11 shrink-0 items-center rounded-full border border-border bg-surface p-1" role="group" aria-label="Language / Bahasa">
      {options.map((option) => (
        <button
          key={option.locale}
          type="button"
          aria-pressed={locale === option.locale}
          aria-label={option.locale === "en" ? "Switch to English" : "Beralih ke Bahasa Indonesia"}
          onClick={() => setLocale(option.locale)}
          className={`min-h-8 rounded-full px-2.5 font-mono text-xs font-medium transition-colors ${
            locale === option.locale ? "bg-text-secondary/10 text-text-primary" : "text-text-secondary hover:text-text-primary"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
