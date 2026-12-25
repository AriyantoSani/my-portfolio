import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  level?: "h1" | "h2";
};

export function SectionHeader({ eyebrow, title, description, action, level = "h2" }: SectionHeaderProps) {
  const Title = level;
  return (
    <div data-reveal className="mb-8 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <div className="mb-3 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-text-secondary">
            <span className="h-px w-6 bg-border" aria-hidden="true" />
            {eyebrow}
          </div>
        ) : null}
        <Title className={level === "h1" ? "text-[40px] font-normal leading-[1.1] tracking-[-0.035em] sm:text-[52px]" : "text-[30px] font-normal leading-tight tracking-[-0.025em] sm:text-[36px]"}>
          {title}
        </Title>
        {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
