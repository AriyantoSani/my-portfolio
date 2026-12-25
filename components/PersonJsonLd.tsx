import { englishProfile } from "@/data/english";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: englishProfile.role,
    address: { "@type": "PostalAddress", addressCountry: "ID" },
    sameAs: [profile.linkedInUrl, profile.githubUrl].filter((url): url is string => Boolean(url)),
    knowsAbout: skillCategories.flatMap((category) => category.skills),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
