"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { LanguageToggle } from "./LanguageToggle";
import { useT } from "./LocaleProvider";
import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  { en: "Home", id: "Beranda", href: "/" },
  { en: "About", id: "Tentang", href: "/about" },
  { en: "Experience", id: "Pengalaman", href: "/experience" },
  { en: "Projects", id: "Proyek", href: "/projects" },
  { en: "Skills", id: "Keahlian", href: "/skills" },
  { en: "Contact", id: "Kontak", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const t = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b border-border bg-background">
      <div className="container-content flex min-h-20 items-center justify-between gap-4 py-4">
        <Link href="/" className="focus-ring shrink-0 rounded-md" aria-label={t("AS. — Ariyanto Sani — Home", "AS. — Ariyanto Sani — Beranda")}>
          <span className="text-lg font-medium tracking-tight">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label={t("Main navigation", "Navigasi utama")}>
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`focus-ring rounded-md py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-text-primary underline underline-offset-8"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {t(item.en, item.id)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:text-text-primary lg:hidden"
            aria-label={open ? t("Close menu", "Tutup menu") : t("Open menu", "Buka menu")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-navigation" className="menu-enter border-t border-border bg-background lg:hidden" aria-label={t("Mobile navigation", "Navigasi mobile")}>
          <div className="container-content grid gap-1 py-4 sm:grid-cols-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`focus-ring flex min-h-11 items-center rounded-md px-3 text-sm font-medium ${
                  isActive(item.href) ? "text-text-primary underline underline-offset-4" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {t(item.en, item.id)}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
