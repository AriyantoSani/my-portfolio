import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-7 items-center rounded-full border border-border px-3 py-1 font-sans text-xs leading-4 text-text-secondary transition-colors duration-200 hover:border-text-secondary/50 hover:text-text-primary">
      {children}
    </span>
  );
}
