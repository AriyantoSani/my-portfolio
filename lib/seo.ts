import type { Metadata } from "next";
import { englishProfile } from "@/data/english";
import { profile } from "@/data/profile";
import { withBasePath } from "./site";

export function createPageMetadata(
  title: string,
  description: string,
  image = "/og-image.webp",
  imageAlt = `${profile.name} — ${englishProfile.role}`,
): Metadata {
  const fullTitle = title.includes(profile.name) ? title : `${title} — ${profile.name}`;
  const imageUrl = withBasePath(image);

  return {
    title,
    description,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: "en_US",
      siteName: profile.name,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
