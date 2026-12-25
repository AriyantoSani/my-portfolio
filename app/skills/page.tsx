import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeader } from "@/components/SectionHeader";
import { Tag } from "@/components/Tag";
import { indonesianSkillCategories } from "@/data/english";
import { skillCategories } from "@/data/skills";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Skills", "Ariyanto Sani's technical skills by category.");

export default function SkillsPage() {
  return (
    <div className="container-content py-16 sm:py-20 lg:py-24">
      <SectionHeader
        level="h1"
        eyebrow={<LocalizedText en="Toolbox" id="Peralatan" />}
        title={<LocalizedText en="Skills" id="Keahlian" />}
        description={<LocalizedText en="A broad toolkit across languages, mobile, web, backend, architecture, testing, and tools. I am currently focused on iOS and mobile development, while staying open to new technologies and languages." id="Berbagai teknologi dan praktik untuk membangun produk digital. Saat ini fokus pada iOS dan mobile development, sambil tetap terbuka terhadap teknologi dan bahasa pemrograman baru." />}
      />
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <section data-reveal key={category.title} className="border-t border-border pt-5">
            <h2 className="text-xl font-medium"><LocalizedText en={category.title} id={indonesianSkillCategories[category.title] ?? category.title} /></h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {category.skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
