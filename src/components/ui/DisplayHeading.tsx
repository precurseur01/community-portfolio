import type { ElementType, HTMLAttributes, ReactNode } from "react";

type DisplaySize = "xl" | "lg" | "md" | "sm";

interface DisplayHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: ElementType;
  size?: DisplaySize;
  /** Balance le texte pour un wrapping élégant (CSS text-wrap: balance) */
  balance?: boolean;
}

const sizeMap: Record<DisplaySize, string> = {
  xl: "text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] font-semibold",
  lg: "text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1] font-semibold",
  md: "text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] font-semibold",
  sm: "text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-[1.1] font-semibold",
};

export function DisplayHeading({
  children,
  as: Tag = "h2",
  size = "md",
  balance = true,
  className = "",
  style,
  ...rest
}: DisplayHeadingProps) {
  return (
    <Tag
      className={`font-display ${sizeMap[size]} text-foreground ${className}`}
      style={balance ? { textWrap: "balance", ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
