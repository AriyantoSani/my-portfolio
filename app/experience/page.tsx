import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeader } from "@/components/SectionHeader";
import { TimelineItem } from "@/components/TimelineItem";
import { education, experiences } from "@/data/experience";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("Experience", "Work experience and education for Ariyanto Sani.");

export default function ExperiencePage() {
  return (
    <div className="container-content py-16 sm:py-20 lg:py-24">
      <SectionHeader
        level="h1"
        eyebrow={<LocalizedText en="Career" id="Karier" />}
        title={<LocalizedText en="Experience & education" id="Pengalaman & pendidikan" />}
        description={<LocalizedText en="My journey building digital products across web, mobile, and backend." id="Perjalanan saya membangun produk digital dari web, mobile, hingga backend." />}
      />

      <section aria-labelledby="work-experience">
        <div data-reveal className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            <LocalizedText en="Professional journey" id="Perjalanan profesional" />
          </p>
          <h2 id="work-experience" className="mt-2 text-[32px] font-medium tracking-tight">
            <LocalizedText en="Work experience" id="Riwayat kerja" />
          </h2>
        </div>
        <ol>
          {experiences.map((experience) => <TimelineItem key={experience.id} item={experience} />)}
        </ol>
      </section>

      <section data-reveal className="mt-16 border-t border-border pt-12" aria-labelledby="education-title">
        <div className="max-w-4xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            <LocalizedText en="Foundation" id="Fondasi" />
          </p>
          <h2 id="education-title" className="mt-2 text-[32px] font-medium tracking-tight">
            <LocalizedText en="Education" id="Pendidikan" />
          </h2>
          <div className="mt-6 space-y-4">
            {education.map((item) => (
              <article key={item.school} className="border-t border-border pt-5">
                <p className="font-mono text-sm text-accent">
                  <LocalizedText en={item.period} id={item.period} /> · <LocalizedText en="Bandung, Indonesia" id={item.location} />
                </p>
                <h3 className="mt-2 text-xl font-medium">{item.school}</h3>
                <p className="mt-2 text-text-secondary"><LocalizedText en="Bachelor of Computer Information Systems" id={item.degree} /></p>
                <p className="mt-3 text-sm font-semibold text-primary"><LocalizedText en={item.note} id={item.note} /></p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
