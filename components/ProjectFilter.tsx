"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/types";
import { ProjectCard } from "./ProjectCard";
import { buttonStyles } from "./Button";
import { useT } from "./LocaleProvider";

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const t = useT();
  const [selected, setSelected] = useState("all");
  const technologies = useMemo(
    () => Array.from(new Set(projects.flatMap((project) => project.techStack))).sort(),
    [projects],
  );
  const filtered = selected === "all"
    ? projects
    : projects.filter((project) => project.techStack.includes(selected));

  return (
    <div>
      <div data-reveal className="mb-10 border-y border-border py-5" aria-label={t("Filter projects by technology", "Filter project berdasarkan teknologi")}>
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm font-medium">{t("Technology filter", "Filter teknologi")}</p>
          <p className="text-sm text-text-secondary" aria-live="polite">{t(`${filtered.length} projects`, `${filtered.length} project`)}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-3">
          {["all", ...technologies].map((technology) => (
            <button
              key={technology}
              type="button"
              aria-pressed={selected === technology}
              onClick={() => setSelected(technology)}
              className={`focus-ring rounded-md px-0 py-1 text-sm font-medium transition-colors ${
                selected === technology ? "text-text-primary underline underline-offset-4" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {technology === "all" ? t("All", "Semua") : technology}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      ) : (
        <div className="surface-card flex min-h-64 flex-col items-center justify-center p-8 text-center">
          <p className="text-xl font-medium">{t("No projects for this filter", "Belum ada project untuk filter ini")}</p>
          <p className="mt-2 max-w-md text-text-secondary">{t("Try another technology or show all projects.", "Coba teknologi lain atau tampilkan semua project.")}</p>
          <button type="button" className={buttonStyles("secondary", "mt-6")} onClick={() => setSelected("all")}>
            {t("Reset filter", "Reset filter")}
          </button>
        </div>
      )}
    </div>
  );
}
