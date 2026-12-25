import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { LocalizedImage } from "@/components/LocalizedImage";
import { LocalizedText } from "@/components/LocalizedText";
import { ProjectGallery } from "@/components/ProjectGallery";
import { RawProjectGallery } from "@/components/RawProjectGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { Tag } from "@/components/Tag";
import { englishProjects } from "@/data/english";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  const english = englishProjects[project.slug];
  return createPageMetadata(project.title, english.description, project.image, english.imageAlt);
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const english = englishProjects[project.slug];
  const heroImage = project.logo ?? { src: project.image, alt: project.imageAlt };
  const showScreenshots = !project.hideScreenshots;

  return (
    <article className="container-content py-12 sm:py-16 lg:py-24">
      <Link href="/projects" className="focus-ring inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-primary hover:text-primary-hover">
        <span aria-hidden="true">←</span> <LocalizedText en="Back to projects" id="Kembali ke projects" />
      </Link>
      <div className="mt-8">
        <SectionHeader
          level="h1"
          eyebrow={<LocalizedText en={english.category} id={project.category} />}
          title={project.title}
          description={<LocalizedText en={english.description} id={project.description} />}
        />
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:gap-12">
        <div>
          <div data-reveal className="relative aspect-[3/2] overflow-hidden rounded-lg border border-border bg-surface">
            <LocalizedImage
              src={heroImage.src}
              enAlt={project.logo ? english.logoAlt ?? heroImage.alt : english.imageAlt}
              idAlt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 700px"
              className={project.logo ? "object-contain p-8 sm:p-12" : "object-cover"}
            />
          </div>
          <section data-reveal className="mt-10" aria-labelledby="problem-title">
            <h2 id="problem-title" className="text-[32px] font-medium"><LocalizedText en="Problem" id="Masalah" /></h2>
            <p className="mt-4 text-text-secondary"><LocalizedText en={english.problem} id={project.problem} /></p>
          </section>
          <section data-reveal className="mt-10" aria-labelledby="solution-title">
            <h2 id="solution-title" className="text-[32px] font-medium"><LocalizedText en="Solution" id="Solusi" /></h2>
            <p className="mt-4 text-text-secondary"><LocalizedText en={english.solution} id={project.solution} /></p>
          </section>
          <section data-reveal className="mt-10" aria-labelledby="results-title">
            <h2 id="results-title" className="text-[32px] font-medium"><LocalizedText en="Results" id="Hasil" /></h2>
            <ul className="mt-4 space-y-3">
              {project.results.map((result, index) => (
                <li key={result} className="flex gap-3 text-text-secondary">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span><LocalizedText en={english.results[index] ?? result} id={result} /></span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside data-reveal className="space-y-6 lg:sticky lg:top-24 lg:self-start" aria-label="Project information">
          <div className="surface-card p-5">
            <h2 className="font-semibold"><LocalizedText en="Role" id="Peran" /></h2>
            <p className="mt-2 text-sm text-text-secondary"><LocalizedText en={english.role} id={project.role} /></p>
            <p className="mt-4 text-sm font-semibold text-text-secondary"><LocalizedText en="Period" id="Periode" /></p>
            <p className="mt-1 text-sm"><LocalizedText en={english.period} id={project.period} /></p>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-semibold">Tech stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((technology) => <Tag key={technology}>{technology}</Tag>)}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {project.demoUrl ? <Button href={project.demoUrl} target="_blank" rel="noreferrer"><LocalizedText en="View demo" id="Lihat demo" /> <span aria-hidden="true">↗</span></Button> : null}
            {project.repoUrl ? <Button href={project.repoUrl} variant="secondary" target="_blank" rel="noreferrer"><LocalizedText en="View repository" id="Lihat repository" /> <span aria-hidden="true">↗</span></Button> : null}
            {project.store?.links.map((link) => (
              <Button key={link.url} href={link.url} variant="secondary" target="_blank" rel="noreferrer">
                {link.label} <span aria-hidden="true">↗</span>
              </Button>
            ))}
            {!project.demoUrl && !project.repoUrl && !project.store ? (
              <p className="rounded-lg border border-dashed border-border p-4 text-sm text-text-secondary"><LocalizedText en="Demo/repository links have not been added." id="Tautan demo/repository belum ditambahkan." /></p>
            ) : null}
          </div>
        </aside>
      </div>
      {showScreenshots && project.gallery && project.gallery.length > 0 ? (
        <section className="mt-12 border-t border-border pt-10" aria-label="Feature screenshots">
          <SectionHeader
            eyebrow="Product shots"
            title={<LocalizedText en="Feature screenshots" id="Screenshot fitur" />}
            description={<LocalizedText en="Screenshots from the mobile portfolio showing the feature flows I developed." id="Tangkapan layar dari mobile portfolio untuk menunjukkan alur fitur yang dikembangkan." />}
          />
          <ProjectGallery images={project.gallery} englishImages={english.gallery} />
        </section>
      ) : null}
      {showScreenshots && project.figmaGallery && project.figmaGallery.length > 0 ? (
        <section className="mt-12 border-t border-border pt-10" aria-label="Figma and raw captures">
          <SectionHeader
            eyebrow={<LocalizedText en="Design references" id="Referensi desain" />}
            title={<LocalizedText en="Figma & raw captures" id="Figma & tangkapan mentah" />}
            description={<LocalizedText en="Raw design references and additional captures, kept separate from the main product flow." id="Referensi desain mentah dan tangkapan tambahan, dipisahkan dari alur produk utama." />}
          />
          <RawProjectGallery images={project.figmaGallery} englishImages={english.figmaGallery} />
        </section>
      ) : null}
      {project.store ? (
        <section className="mt-12 border-t border-border pt-10" aria-label="Official app information">
          <SectionHeader
            eyebrow="Official app listing"
            title={<LocalizedText en="Official app in the store" id="Aplikasi resmi di store" />}
            description={<LocalizedText en="The features below come from the official App Store/Google Play listing. They are not a claim that every feature was built during a specific project period. Store content may change with app versions." id="Fitur berikut adalah informasi produk dari listing resmi App Store/Google Play, bukan klaim bahwa seluruh fitur dikerjakan pada periode project tertentu. Konten store dapat berubah mengikuti versi aplikasi." />}
          />
          <div data-reveal className="surface-card p-5 sm:p-6">
            <h3 className="text-xl font-medium">{project.store.name}</h3>
            <p className="mt-3 text-text-secondary"><LocalizedText en={english.store?.description ?? project.store.description} id={project.store.description} /></p>
            <ul className="mt-5 space-y-3">
              {project.store.features.map((feature, index) => (
                <li key={feature} className="flex gap-3 text-text-secondary">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span><LocalizedText en={english.store?.features[index] ?? feature} id={feature} /></span>
                </li>
              ))}
            </ul>
          </div>
          {project.store.gallery && project.store.gallery.length > 0 ? (
            <div className="mt-10">
              <h3 className="text-2xl font-medium"><LocalizedText en="Official app screenshots" id="Screenshot aplikasi resmi" /></h3>
              <p className="mt-2 text-sm text-text-secondary"><LocalizedText en="Promotional material from the official listing, stored locally to keep the page static." id="Materi promosi dari listing resmi, disimpan lokal agar halaman tetap statis." /></p>
              <div className="mt-6">
                <ProjectGallery images={project.store.gallery} englishImages={english.store?.gallery} />
              </div>
            </div>
          ) : null}
        </section>
      ) : null}
      <div data-reveal className="mt-12 border-t border-border pt-8">
        <Button href="/contact" variant="secondary"><LocalizedText en="Discuss a similar project" id="Diskusikan project serupa" /> <span aria-hidden="true">→</span></Button>
      </div>
    </article>
  );
}
