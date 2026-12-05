import type { HTMLAttributes, ReactNode } from "react";

type SectionSize = "sm" | "md" | "lg";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  size?: SectionSize;
  contained?: boolean;
  as?: "section" | "div" | "article" | "header" | "footer";
}

const sizeMap: Record<SectionSize, string> = {
  sm: "py-section-sm",
  md: "py-section",
  lg: "py-section-lg",
};

export function Section({
  children,
  size = "md",
  contained = true,
  as: Tag = "section",
  className = "",
  ...rest
}: SectionProps) {
  const padY = sizeMap[size];
  const containerCls = contained
    ? "mx-auto w-full max-w-container px-6 sm:px-8"
    : "";

  return (
    <Tag className={`${padY} ${className}`} {...rest}>
      {contained ? <div className={containerCls}>{children}</div> : children}
    </Tag>
  );
}
