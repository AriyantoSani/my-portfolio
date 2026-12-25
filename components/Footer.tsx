import Link from "next/link";
import { profile } from "@/data/profile";
import { LocalizedText } from "./LocalizedText";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-content flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="focus-ring rounded-md font-medium">{profile.name}</Link>
          <p className="mt-1 text-sm text-text-secondary"><LocalizedText en="Built with Next.js" id="Dibangun dengan Next.js" /> · {new Date().getFullYear()}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a className="focus-ring rounded-sm text-text-secondary hover:text-primary" href={`mailto:${profile.email}`}>Email</a>
          {profile.githubUrl ? (
            <a className="focus-ring rounded-sm text-text-secondary hover:text-primary" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
          ) : (
            <span className="text-text-secondary" title="GitHub link not added">GitHub <span className="text-xs"><LocalizedText en="(placeholder)" id="(placeholder)" /></span></span>
          )}
          {profile.linkedInUrl ? (
            <a className="focus-ring rounded-sm text-text-secondary hover:text-primary" href={profile.linkedInUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          ) : (
            <span className="text-text-secondary">LinkedIn <LocalizedText en="(placeholder)" id="(placeholder)" /></span>
          )}
        </div>
      </div>
    </footer>
  );
}
