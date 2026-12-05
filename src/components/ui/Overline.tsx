import type { HTMLAttributes, ReactNode } from "react";

interface OverlineProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: "muted" | "primary" | "accent" | "signal";
}

const toneMap = {
  muted: "text-muted-foreground",
  primary: "text-primary",
  accent: "text-accent",
  signal: "text-[hsl(var(--warning))]",
} as const;

export function Overline({
  children,
  tone = "muted",
  className = "",
  ...rest
}: OverlineProps) {
  return (
    <span
      className={`overline ${toneMap[tone]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
