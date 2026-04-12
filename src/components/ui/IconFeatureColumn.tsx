import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type IconFeatureColumnProps = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
};

/** Centered icon + title + body (e.g. home “service support” trio). */
export function IconFeatureColumn({ icon, title, children, className }: IconFeatureColumnProps) {
  return (
    <div className={cn("group min-w-0 px-1 text-center", className)}>
      <div
        className={cn(
          "mx-auto mb-4 flex items-center justify-center rounded-2xl bg-primary/5 text-primary transition-colors md:mb-8 md:rounded-3xl",
          "h-16 w-16 md:h-20 md:w-20",
          "md:group-hover:bg-primary/10",
        )}
      >
        {icon}
      </div>
      <h3 className="font-headline mb-2 text-xl font-bold text-primary md:mb-4 md:text-2xl">{title}</h3>
      <p className="mx-auto max-w-xs text-on-surface-variant text-sm leading-relaxed md:text-base">{children}</p>
    </div>
  );
}
