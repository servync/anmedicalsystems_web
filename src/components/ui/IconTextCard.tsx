import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Appearance = "softStack" | "brandRow";

type IconTextCardProps = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  appearance?: Appearance;
  className?: string;
};

/**
 * Shared value / statement card. Mobile: tighter padding & type scale; md+: original density.
 */
export function IconTextCard({
  icon,
  title,
  children,
  appearance = "softStack",
  className,
}: IconTextCardProps) {
  if (appearance === "brandRow") {
    return (
      <div
        className={cn(
          "min-w-0 rounded-xl border border-outline-variant/20 bg-white shadow-sm",
          "p-4 md:p-8 flex gap-3 md:gap-6 items-start",
          "transition-all duration-500 cursor-default group",
          "md:hover:scale-[1.03] md:hover:shadow-xl",
          className,
        )}
      >
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-lg bg-primary transition-colors",
            "h-11 w-11 min-h-[44px] min-w-[44px] md:h-12 md:w-12 md:min-h-0 md:min-w-0",
            "group-hover:bg-secondary",
            "[&_.material-symbols-outlined]:text-white",
          )}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-primary md:text-xl mb-1.5 md:mb-2">{title}</h3>
          <div className="text-on-surface-variant text-sm leading-relaxed md:text-lg md:leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "min-w-0 border border-slate-100 bg-white shadow-sm",
        "rounded-2xl p-4 md:rounded-3xl md:p-10",
        "transition-all duration-300 md:hover:-translate-y-2 md:hover:shadow-xl",
        className,
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center justify-center rounded-xl bg-primary/5 text-primary md:mb-8 md:rounded-2xl",
          "h-11 w-11 min-h-[44px] min-w-[44px] md:h-12 md:w-12 md:min-h-0 md:min-w-0",
        )}
      >
        {icon}
      </div>
      <h3 className="font-headline mb-2 text-xl font-bold text-primary md:mb-4 md:text-2xl">{title}</h3>
      <div className="text-on-surface-variant text-sm leading-relaxed md:text-base">{children}</div>
    </div>
  );
}
