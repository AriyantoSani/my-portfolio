import Link from "next/link";
import { englishProjects } from "@/data/english";
import type { Project } from "@/data/types";
import { LocalizedImage } from "./LocalizedImage";
import { LocalizedText } from "./LocalizedText";
import { Tag } from "./Tag";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const english = englishProjects[project.slug];
  const cardImage = project.logo ?? { src: project.image, alt: project.imageAlt };

  return (
    <article data-reveal className="group flex h-full flex-col border-t border-border pt-5">
      <Link href={`/projects/${project.slug}`} className={`focus-ring relative block aspect-[16/10] overflow-hidden rounded-lg ${project.logo ? "bg-surface" : "bg-text-secondary/5"}`} tabIndex={-1}>
        <LocalizedImage
          src={cardImage.src}
          enAlt={project.logo ? english.logoAlt ?? cardImage.alt : english.imageAlt}
          idAlt={cardImage.alt}
          fill
          priority={priority}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className={project.logo
            ? "object-contain p-8 transition-transform duration-300 group-hover:scale-[1.03] sm:p-10"
            : "object-cover transition-transform duration-300 group-hover:scale-[1.03]"}
        />
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
          <LocalizedText en={english.category} id={project.category} />
        </p>
        <h3 className="mt-3 text-xl font-medium leading-7 tracking-tight">
          <Link href={`/projects/${project.slug}`} className="focus-ring rounded-sm transition-colors hover:text-text-secondary">{project.title}</Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">
          <LocalizedText en={english.description} id={project.description} />
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.slice(0, 3).map((technology) => <Tag key={technology}>{technology}</Tag>)}
        </div>
        <Link href={`/projects/${project.slug}`} className="focus-ring mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-md text-sm font-medium text-text-primary hover:text-text-secondary">
          <LocalizedText en="View case study" id="Lihat case study" /> <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  );
}
