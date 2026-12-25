import Link from "next/link";
import type { ReactNode } from "react";
import { withBasePath } from "@/lib/site";

type ButtonVariant = "primary" | "secondary" | "ghost";

export function buttonStyles(variant: ButtonVariant = "primary", className = "") {
  const variants: Record<ButtonVariant, string> = {
    primary: "border-primary bg-primary text-on-primary hover:border-primary-hover hover:bg-primary-hover",
    secondary: "border-border bg-surface text-text-primary hover:border-text-secondary hover:bg-text-secondary/5",
    ghost: "border-transparent bg-transparent text-text-primary hover:bg-text-secondary/5 hover:text-text-secondary",
  };

  return `focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;
}

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  download,
  target,
  rel,
  type = "button",
  disabled,
}: ButtonProps) {
  const classes = buttonStyles(variant, className);

  if (href?.startsWith("http") || (href && download)) {
    return (
      <a href={download && href ? withBasePath(href) : href} className={classes} target={target} rel={rel} download={download}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel} download={download}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
