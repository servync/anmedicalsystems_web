import Image from "next/image";
import Link from "next/link";

type SeriesFeatureCardProps = {
  href: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
};

export function SeriesFeatureCard({ href, imageSrc, imageAlt, title, description }: SeriesFeatureCardProps) {
  return (
    <div className="group min-w-0 overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 md:rounded-3xl md:hover:shadow-2xl">
      <div className="relative max-md:aspect-[16/10] max-md:max-h-[200px] overflow-hidden md:aspect-[4/3] md:max-h-none bg-[#f4f5f7]">
        <Image
          className="object-contain transition-transform duration-700 group-hover:scale-105 mix-blend-darken"
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4 md:p-10">
        <h3 className="font-headline mb-2 text-xl font-bold text-primary md:mb-4 md:text-2xl">{title}</h3>
        <p className="mb-6 text-sm leading-relaxed text-on-surface-variant md:mb-10 md:text-base">{description}</p>
        <Link
          className="inline-flex min-h-11 cursor-pointer flex-row items-center gap-2 font-bold text-primary transition-all hover:gap-3"
          href={href}
        >
          Explore Series{" "}
          <span className="material-symbols-outlined text-lg" data-icon="east">
            east
          </span>
        </Link>
      </div>
    </div>
  );
}
