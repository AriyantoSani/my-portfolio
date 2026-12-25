import { englishExperiences } from "@/data/english";
import type { Experience } from "@/data/types";
import { LocalizedText } from "./LocalizedText";
import { Tag } from "./Tag";

export function TimelineItem({ item }: { item: Experience }) {
  const english = englishExperiences[item.id];

  return (
    <li data-reveal className="relative border-l border-border pb-12 pl-6 last:pb-0 sm:pl-8">
      <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary" aria-hidden="true" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-medium leading-7"><LocalizedText en={english.role} id={item.role} /></h3>
          <p className="mt-1 font-semibold text-accent">{item.company}</p>
        </div>
        <div className="shrink-0 text-sm text-text-secondary sm:text-right">
          <p><LocalizedText en={english.period} id={item.period} /></p>
          <p><LocalizedText en={english.location} id={item.location} /></p>
          {item.current ? <p className="mt-1 font-semibold text-primary"><LocalizedText en="● Present" id="● Sekarang" /></p> : null}
        </div>
      </div>
      <p className="mt-4 text-text-secondary"><LocalizedText en={english.description} id={item.description} /></p>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-text-secondary">
        {item.achievements.map((achievement, index) => (
          <li key={achievement} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span><LocalizedText en={english.achievements[index] ?? achievement} id={achievement} /></span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
        {item.technologies.map((technology) => <Tag key={technology}>{technology}</Tag>)}
      </div>
    </li>
  );
}
