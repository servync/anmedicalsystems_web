"use client";

import styles from './Gallery.module.css';
import Image from 'next/image';

const GALLERY_DATA = [
  { id: 1, src: '/images/gallery/1_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 2, src: '/images/gallery/2_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 3, src: '/images/gallery/3_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 4, src: '/images/gallery/4_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 5, src: '/images/gallery/5_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 6, src: '/images/gallery/6_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 7, src: '/images/gallery/7_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 9, src: '/images/gallery/9_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
  { id: 10, src: '/images/gallery/10_gallary.jpg', alt: 'A.N. Medical Systems Gallery' },
];

export default function Gallery() {
  // Duplicate images for a seamless infinite scroll loop
  const scrollItems = [...GALLERY_DATA, ...GALLERY_DATA];

  return (
    <section className={styles.gallerySection}>
      <div className={styles.titleWrapper}>
        <span className={styles.categorySub}>Gallery</span>
        <h2>Our Work & Achievements</h2>
      </div>

      <div className={styles.scrollWrapper}>
        <div className={styles.scrollContainer}>
          {scrollItems.map((item, index) => (
            <div key={`${item.id}-${index}`} className={styles.itemWrapper}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 300px, 400px"
                style={{ objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
