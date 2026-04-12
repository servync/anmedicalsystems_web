import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Vertical rhythm: mobile-tighter, tablet/desktop unchanged */
export const sectionY = {
  default: "py-12 md:py-24",
  compact: "py-10 md:py-24",
  hero: "py-10 pb-12 md:py-20 md:pb-20",
  spacious: "py-14 md:py-32",
} as const;

type SectionContainerProps = {
  children: ReactNode;
  className?: string;
  /** default: page gutters; wideInner: home products band */
  variant?: "default" | "wideInner";
};

const containerPadding: Record<NonNullable<SectionContainerProps["variant"]>, string> = {
  default: "px-4 md:px-12 lg:px-20",
  wideInner: "px-4 md:px-6 lg:px-12",
};

export function SectionContainer({ children, className, variant = "default" }: SectionContainerProps) {
  return (
    <div className={cn("max-w-[1440px] w-full min-w-0 mx-auto", containerPadding[variant], className)}>
      {children}
    </div>
  );
}

type PageSectionProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function PageSection({ as: Tag = "section", className, children }: PageSectionProps) {
  return (
    <Tag className={cn("relative w-full min-w-0 max-w-full overflow-x-clip", className)}>{children}</Tag>
  );
}
