import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { LocalizedText } from "@/components/LocalizedText";
import { LocaleProvider } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { ScrollAnimations } from "@/components/ScrollAnimations";
import { englishProfile } from "@/data/english";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/site";
import "./globals.css";

const ogImage = withBasePath("/og-image.webp");

const themeScript = `
  (function () {
    try {
      var stored = localStorage.getItem('theme');
      var dark = stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var locale = localStorage.getItem('locale');
      if (locale === 'en' || locale === 'id') document.documentElement.lang = locale;
      document.documentElement.classList.toggle('dark', dark);
    } catch (error) {}
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl).origin,
  title: {
    default: `${profile.name} — ${englishProfile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: englishProfile.summary,
  openGraph: {
    title: `${profile.name} — ${englishProfile.role}`,
    description: englishProfile.summary,
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    images: [{ url: ogImage, width: 1200, height: 630, alt: `${profile.name} — ${englishProfile.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${englishProfile.role}`,
    description: englishProfile.summary,
    images: [ogImage],
  },
  icons: { icon: withBasePath("/favicon.svg") },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LocaleProvider>
          <a href="#main-content" className="focus-ring fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-primary px-4 py-2 text-on-primary transition-transform focus:translate-y-0">
            <LocalizedText en="Skip to content" id="Lewati ke konten" />
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <ScrollAnimations />
          <Footer />
          <PersonJsonLd />
          <Analytics />
        </LocaleProvider>
      </body>
    </html>
  );
}
