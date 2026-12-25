import Script from "next/script";
import { profile } from "@/data/profile";

export function Analytics() {
  const domain = new URL(profile.siteUrl).hostname;
  if (domain === "localhost" || domain === "127.0.0.1") return null;

  // Plausible is cookie-less by default. Set NEXT_PUBLIC_SITE_URL to the production domain.
  return <Script defer data-domain={domain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />;
}
