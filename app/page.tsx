import { Button } from "@/components/Button";
import { LocalizedText } from "@/components/LocalizedText";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { englishProfile } from "@/data/english";
import { featuredProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(`${profile.name} — ${englishProfile.role}`, englishProfile.summary);

export default function HomePage() {
  return (
    <>
      <section data-reveal className="border-b border-border">
        <div className="container-content grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-20 lg:py-24">
          <div>
            <p className="mb-3 text-sm font-medium text-text-secondary">
              <LocalizedText en="Hello, I am" id="Halo, saya" />
            </p>
            <h1 className="max-w-3xl text-[40px] font-normal leading-[1.1] tracking-[-0.04em] sm:text-[52px] lg:text-[60px]">
              {profile.name}<span className="text-text-secondary" aria-hidden="true">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-medium leading-8 text-text-secondary sm:text-2xl">
              <LocalizedText en={englishProfile.role} id={profile.role} />
            </p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
              <LocalizedText en={englishProfile.summary} id={profile.summary} />
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/projects">
                <LocalizedText en="View projects" id="Lihat Project" /> <span aria-hidden="true">→</span>
              </Button>
              <Button href={profile.cvUrl} variant="secondary" download>
                <LocalizedText en="Download CV" id="Download CV" /> <span aria-hidden="true">↓</span>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary" aria-label="Core technologies">
              {["Mobile", "Web", "Full-stack"].map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </div>

          <aside className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" aria-label="Profile summary">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-secondary">
              <LocalizedText en="Profile at a glance" id="Profil secara singkat" />
            </p>
            <h2 className="mt-4 text-2xl font-normal leading-8 tracking-tight">
              <LocalizedText en="Building useful digital products" id="Membangun produk digital yang bermanfaat" />
            </h2>
            <dl className="mt-6 space-y-5">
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
                  <LocalizedText en="Core focus" id="Fokus utama" />
                </dt>
                <dd className="mt-1 font-medium">Mobile · Web · Full-stack</dd>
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
            <Button href="/about" variant="ghost" className="mt-6 px-0">
              <LocalizedText en="Read my story" id="Baca cerita saya" /> <span aria-hidden="true">→</span>
            </Button>
          </aside>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20 lg:py-24" aria-label="Featured projects">
        <div className="container-content">
          <SectionHeader
            eyebrow={<LocalizedText en="Selected work" id="Pekerjaan terpilih" />}
            title={<LocalizedText en="Featured projects" id="Project unggulan" />}
            description={<LocalizedText en="Three products that show my experience in mobile, digital banking, and full-stack development." id="Tiga produk yang menunjukkan pengalaman saya di mobile, perbankan digital, dan full-stack." />}
            action={<Button href="/projects" variant="ghost"><LocalizedText en="All projects" id="Semua project" /> <span aria-hidden="true">→</span></Button>}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} priority={index === 0} />)}
          </div>
        </div>
      </section>

      <section data-reveal className="container-content py-16 sm:py-20" aria-label="Contact call to action">
        <div className="flex flex-col gap-6 border-t border-border pt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div>
            <p className="text-sm font-medium text-text-secondary">
              <LocalizedText en="Let's work together" id="Mari bekerja sama" />
            </p>
            <h2 className="mt-2 text-[32px] font-normal leading-tight tracking-tight">
              <LocalizedText en="Have a project or opportunity?" id="Punya project atau peluang?" />
            </h2>
            <p className="mt-3 max-w-xl text-text-secondary">
              <LocalizedText en="Let's discuss how I can help build reliable products." id="Mari diskusikan bagaimana saya dapat membantu membangun produk yang andal." />
            </p>
          </div>
          <Button href="/contact" className="self-start lg:self-auto">
            <LocalizedText en="Get in touch" id="Hubungi saya" /> <span aria-hidden="true">→</span>
          </Button>
        </div>
      </section>
    </>
  );
}
