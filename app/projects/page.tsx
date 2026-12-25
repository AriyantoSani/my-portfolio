import { LocalizedText } from "@/components/LocalizedText";
import { ProjectFilter } from "@/components/ProjectFilter";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Projects", "Mobile, web, and full-stack projects built by Ariyanto Sani.");

export default function ProjectsPage() {
  return (
    <div className="container-content py-16 sm:py-20 lg:py-24">
      <SectionHeader
        level="h1"
        eyebrow={<LocalizedText en="Selected work" id="Pekerjaan terpilih" />}
        title={<LocalizedText en="Projects" id="Proyek" />}
        description={<LocalizedText en="Product case studies I have worked on. Use the filters to find a specific technology." id="Case study produk yang saya kerjakan. Gunakan filter untuk menemukan teknologi tertentu." />}
      />
      <h2 className="sr-only"><LocalizedText en="Project list" id="Daftar project" /></h2>
      <ProjectFilter projects={projects} />
    </div>
  );
}
