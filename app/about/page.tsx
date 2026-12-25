import { Button } from "@/components/Button";
import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeader } from "@/components/SectionHeader";
import { Tag } from "@/components/Tag";
import { englishProfile, indonesianSkillCategories } from "@/data/english";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("About", `Profile, areas of expertise, and availability for ${profile.name}.`);

const architectureBestPractices = [
  { en: "SOLID Principles", id: "Prinsip SOLID" },
  { en: "Separation of Concerns", id: "Pemisahan tanggung jawab" },
  { en: "Loose Coupling", id: "Kopling longgar" },
  { en: "Automated Testing", id: "Automated testing" },
  { en: "Architecture Documentation", id: "Dokumentasi arsitektur" },
];

export default function AboutPage() {
  const capabilityAreas = skillCategories.filter((category) =>
    ["Programming Languages", "Architecture & Design", "Backend & Database", "DevOps & Tools"].includes(category.title),
  );

  return (
    <div className="container-content py-16 sm:py-20 lg:py-24">
      <SectionHeader
        level="h1"
        eyebrow={<LocalizedText en="About" id="Tentang" />}
        title={<LocalizedText en="About me" id="Tentang saya" />}
        description={<LocalizedText en="My experience, working style, and priorities." id="Pengalaman, cara kerja, dan hal yang saya prioritaskan." />}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div className="space-y-12">
          <section data-reveal className="border-t border-border pt-6" aria-labelledby="bio-title">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-secondary">
              <LocalizedText en="Introduction" id="Pengantar" />
            </p>
            <h2 id="bio-title" className="mt-2 text-2xl font-medium tracking-tight"><LocalizedText en="Bio" id="Profil singkat" /></h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-text-secondary">
              {profile.bio.map((paragraph, index) => (
                <p key={paragraph}><LocalizedText en={englishProfile.bio[index] ?? paragraph} id={paragraph} /></p>
              ))}
            </div>
          </section>

          <section data-reveal aria-labelledby="expertise-title">
            <div className="border-t border-border pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-secondary">
                <LocalizedText en="Capabilities" id="Kemampuan" />
              </p>
              <h2 id="expertise-title" className="mt-2 text-2xl font-medium tracking-tight">
                <LocalizedText en="A broad toolkit" id="Berbagai keahlian" />
              </h2>
            </div>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {capabilityAreas.map((category) => (
                <section key={category.title} className="border-t border-border pt-5">
                  <h3 className="text-lg font-medium text-text-primary">
                    <LocalizedText en={category.title} id={indonesianSkillCategories[category.title] ?? category.title} />
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.slice(0, 6).map((skill) => <Tag key={skill}>{skill}</Tag>)}
                  </div>
                  {category.title === "Architecture & Design" ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {architectureBestPractices.map((practice) => (
                        <Tag key={practice.en}><LocalizedText en={practice.en} id={practice.id} /></Tag>
                      ))}
                    </div>
                  ) : null}
                </section>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          <section data-reveal className="border-t border-border pt-5" aria-labelledby="profile-details-title">
            <h2 id="profile-details-title" className="text-lg font-medium"><LocalizedText en="Profile details" id="Detail profil" /></h2>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                  <LocalizedText en="Location" id="Lokasi" />
                </dt>
                <dd className="mt-1 font-medium">
                  <LocalizedText en={englishProfile.location} id={profile.location} />
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                  <LocalizedText en="Availability" id="Ketersediaan" />
                </dt>
                <dd className="mt-1 text-sm text-text-secondary">
                  <LocalizedText en={englishProfile.availability} id={profile.availability} />
                </dd>
              </div>
            </dl>
          </section>

          <section data-reveal className="border-t border-border pt-5" aria-labelledby="approach-title">
            <h2 id="approach-title" className="text-lg font-medium">
              <LocalizedText en="Working approach" id="Cara bekerja" />
            </h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              <LocalizedText en="Clean architecture, thoughtful testing, and open collaboration." id="Arsitektur yang bersih, testing yang matang, dan kolaborasi yang terbuka." />
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { en: "Clean Architecture", id: "Clean Architecture" },
                { en: "Testing", id: "Testing" },
                { en: "Collaboration", id: "Kolaborasi" },
              ].map((practice) => <Tag key={practice.en}><LocalizedText en={practice.en} id={practice.id} /></Tag>)}
            </div>
          </section>

          <div className="flex flex-wrap gap-3">
            <Button href="/contact">
              <LocalizedText en="Discuss your project" id="Diskusikan project Anda" /> <span aria-hidden="true">→</span>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
