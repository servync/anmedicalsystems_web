import Image from "next/image";

type Probe = { name: string; src: string | null };

/** "Probes included (N)" under the unit gallery: photo cards, or text chips when no probe has a photo. */
export function ProbesIncluded({ probes }: { probes: Probe[] }) {
  if (probes.length === 0) return null;
  const withPhotos = probes.some((p) => p.src);

  return (
    <section
      aria-labelledby="probes-included"
      className="mt-4 rounded-xl border border-outline-variant/10 bg-white p-3 shadow-sm md:rounded-2xl md:p-4"
    >
      <h2 id="probes-included" className="mb-3 text-sm font-bold text-primary">
        Probes included ({probes.length})
      </h2>
      {withPhotos ? (
        <ul className="flex snap-x gap-2 overflow-x-auto pb-1 md:gap-3">
          {probes.map((p, i) => (
            <li key={`${p.name}-${i}`} className="w-24 shrink-0 snap-start md:w-28">
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-[#f0f2f5]">
                {p.src ? (
                  <Image src={p.src} alt="" fill sizes="112px" className="object-contain mix-blend-darken p-1.5" />
                ) : (
                  <span className="material-symbols-outlined text-3xl text-outline" aria-hidden>
                    medical_services
                  </span>
                )}
              </div>
              <p className="mt-1.5 line-clamp-2 break-words text-xs font-semibold leading-snug text-on-surface" title={p.name}>
                {p.name}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {probes.map((p, i) => (
            <li
              key={`${p.name}-${i}`}
              className="max-w-full break-words rounded-2xl border border-outline-variant/40 bg-surface-container-low px-3 py-1.5 text-xs font-semibold text-on-surface"
            >
              {p.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
