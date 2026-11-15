import Image from "next/image";
import type { CatalogCardItem } from "./product-catalog-data";

type ProductCatalogCardProps = {
  item: CatalogCardItem;
};

const cardClassName =
  "flex-none shrink-0 snap-start w-[min(17.5rem,calc(100vw-2.25rem))] sm:w-[min(19rem,calc(100vw-2.5rem))] md:w-[calc((100%-3rem)/3)] max-w-none bg-white rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-outline-variant/10 group hover:shadow-md transition-shadow block no-underline text-inherit min-w-0";

export function ProductCatalogCard({ item }: ProductCatalogCardProps) {
  const content = (
    <>
      <div className="mb-3 md:mb-4 h-28 sm:h-32 md:h-auto md:aspect-[4/3] rounded-lg md:rounded-xl overflow-hidden bg-[#f0f2f5] p-2 md:p-6 flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          {item.img ? (
            <Image
              src={item.img}
              alt={item.name}
              fill
              className="object-contain object-center mix-blend-darken group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 767px) 240px, (max-width: 1024px) 28vw, 22vw"
            />
          ) : (
            <span className="material-symbols-outlined text-5xl text-outline" aria-hidden>
              medical_services
            </span>
          )}
        </div>
      </div>
      <h3 className="text-base md:text-xl font-bold text-primary mb-1.5 md:mb-2 leading-snug break-words">{item.name}</h3>
      <p className="text-[11px] md:text-sm text-on-surface-variant leading-relaxed line-clamp-4 md:line-clamp-none">{item.desc}</p>
    </>
  );

  return item.href ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={cardClassName}>
      {content}
    </a>
  ) : (
    <div className={cardClassName}>{content}</div>
  );
}
