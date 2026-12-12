"use client";

import styles from "./Gallery.module.css";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { COMPANY_NAME } from "@/constants";

export type GalleryItem = { id: string | number; src: string; alt: string };

const GALLERY_DATA: GalleryItem[] = [
  { id: 1, src: "/images/gallery/1_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 2, src: "/images/gallery/2_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 3, src: "/images/gallery/3_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 4, src: "/images/gallery/4_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 5, src: "/images/gallery/5_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 6, src: "/images/gallery/6_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 7, src: "/images/gallery/7_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 9, src: "/images/gallery/9_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
  { id: 10, src: "/images/gallery/10_gallary.jpg", alt: `${COMPANY_NAME} Gallery` },
];

const MOBILE_MQ = "(max-width: 767px)";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return isMobile;
}

function MobileGalleryStrip({ items }: { items: GalleryItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveFromScroll = useCallback(() => {
    const scroller = scrollRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const viewCenter = scroller.scrollLeft + scroller.clientWidth / 2;
    const slides = track.querySelectorAll<HTMLElement>("[data-slide-index]");
    let best = 0;
    let bestDist = Infinity;

    slides.forEach((slide) => {
      const idx = Number(slide.dataset.slideIndex);
      if (Number.isNaN(idx)) return;
      const mid = slide.offsetLeft + slide.offsetWidth / 2;
      const d = Math.abs(mid - viewCenter);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });

    setActiveIndex((prev) => (prev !== best ? best : prev));
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      updateActiveFromScroll();
    });
  }, [updateActiveFromScroll]);

  useLayoutEffect(() => {
    updateActiveFromScroll();
  }, [updateActiveFromScroll]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const ro = new ResizeObserver(() => updateActiveFromScroll());
    ro.observe(scroller);
    return () => ro.disconnect();
  }, [updateActiveFromScroll]);

  const scrollToIndex = useCallback((index: number) => {
    const scroller = scrollRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;
    const slide = track.querySelector<HTMLElement>(
      `[data-slide-index="${index}"]`,
    );
    if (!slide) return;
    const target =
      slide.offsetLeft + slide.offsetWidth / 2 - scroller.clientWidth / 2;
    const max = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollTo({
      left: Math.max(0, Math.min(max, target)),
      behavior: "smooth",
    });
  }, []);

  const goPrev = useCallback(() => {
    scrollToIndex(Math.max(0, activeIndex - 1));
  }, [activeIndex, scrollToIndex]);

  const goNext = useCallback(() => {
    scrollToIndex(Math.min(items.length - 1, activeIndex + 1));
  }, [activeIndex, items.length, scrollToIndex]);

  const atStart = activeIndex <= 0;
  const atEnd = activeIndex >= items.length - 1;

  return (
    <>
      <div className={styles.mobileCarousel}>
        <button
          type="button"
          className={`${styles.navBtn} ${styles.navBtnLeft}`}
          onClick={goPrev}
          disabled={atStart}
          aria-label="Previous photo"
        >
          <span className="material-symbols-outlined" data-icon="chevron_left">
            chevron_left
          </span>
        </button>
        <div
          ref={scrollRef}
          className={styles.scrollWrapperMobile}
          onScroll={scheduleUpdate}
        >
          <div ref={trackRef} className={styles.scrollContainerMobile}>
            {items.map((item, index) => (
              <div
                key={item.id}
                className={`${styles.itemWrapper} ${styles.itemWrapperMobile}`}
                data-slide-index={index}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 82vw, 400px"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className={`${styles.navBtn} ${styles.navBtnRight}`}
          onClick={goNext}
          disabled={atEnd}
          aria-label="Next photo"
        >
          <span className="material-symbols-outlined" data-icon="chevron_right">
            chevron_right
          </span>
        </button>
      </div>
      <div className={styles.dots} role="tablist" aria-label="Gallery slides">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Photo ${index + 1} of ${items.length}`}
            className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
            onClick={() => scrollToIndex(index)}
          />
        ))}
      </div>
    </>
  );
}

export default function Gallery({ items = GALLERY_DATA }: { items?: GalleryItem[] }) {
  const isMobile = useIsMobile();
  const scrollItems = [...items, ...items];

  return (
    <section className={styles.gallerySection}>
      <div className={styles.titleWrapper}>
        <span className={styles.categorySub}>Gallery</span>
        <h2>Our Work & Achievements</h2>
      </div>

      {isMobile ? (
        <MobileGalleryStrip items={items} />
      ) : (
        <div className={styles.scrollWrapper}>
          <div className={styles.scrollContainer}>
            {scrollItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className={styles.itemWrapper}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 300px, 400px"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
