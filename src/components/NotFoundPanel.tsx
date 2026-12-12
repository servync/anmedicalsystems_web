import Link from "next/link";
import { PageSection, SectionContainer, sectionY } from "@/components/layout/PageSection";
import { cn } from "@/lib/cn";

type PanelLink = { href: string; label: string; primary?: boolean };

/** Friendly "not found" message in the site's style, used instead of the bare 404 page. */
export function NotFoundPanel({ icon, title, text, links }: { icon: string; title: string; text: string; links: PanelLink[] }) {
  return (
    <PageSection className={cn("bg-surface-container-low", sectionY.default)}>
      <SectionContainer>
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-sm md:p-12">
          <span className="material-symbols-outlined mb-4 text-4xl text-primary" aria-hidden>
            {icon}
          </span>
          <h1 className="mb-3 font-headline text-2xl font-extrabold text-primary md:text-3xl">{title}</h1>
          <p className="mb-6 text-on-surface-variant">{text}</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "inline-flex min-h-11 items-center justify-center rounded-xl px-6 py-3 font-bold transition-colors",
                  l.primary
                    ? "bg-primary text-on-primary hover:bg-primary-container"
                    : "border border-primary/30 text-primary hover:bg-surface-container-low",
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </SectionContainer>
    </PageSection>
  );
}
