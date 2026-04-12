import Image from "next/image";
import type { CatalogCardItem } from "./product-catalog-data";

type ProductCatalogCardProps = {
  item: CatalogCardItem;
};

export function ProductCatalogCard({ item }: ProductCatalogCardProps) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-none shrink-0 snap-start w-[calc(100%-1.5rem)] md:w-[calc((100%-3rem)/3)] max-w-none bg-white rounded-2xl p-4 shadow-sm border border-outline-variant/10 group hover:shadow-md transition-shadow block no-underline text-inherit"
    >
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#f0f2f5] mb-5 p-6 relative">
        <Image
          src={item.img}
          alt={item.name}
          fill
          className="object-contain mix-blend-darken group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 85vw, 28vw"
        />
      </div>
      <h3 className="text-xl font-bold text-primary mb-2">{item.name}</h3>
      <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
    </a>
  );
}
