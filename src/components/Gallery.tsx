import React from 'react';
import { motion } from 'framer-motion';
import { FLORENCE_ASSETS } from '../data/assets';

interface GalleryPhotoTile {
  id: string;
  src: string;
  alt: string;
  captionFa: string;
  captionEn: string;
  spanClass: string;
}

const GALLERY_PHOTOS: GalleryPhotoTile[] = [
  {
    id: 'gal-pour',
    src: FLORENCE_ASSETS.aboutBrewing,
    alt: 'باریستای جوان در حال دم‌آوری قهوه دستی با کتری برنجی روی کانتر سفید و فضای سبز کافه فلورانس',
    captionFa: 'آیین دم‌آوری و کنترل دقیق عصاره',
    captionEn: 'Pour Over Ritual',
    spanClass: 'sm:col-span-2 lg:col-span-6 lg:row-span-2 aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto',
  },
  {
    id: 'gal-espresso',
    src: FLORENCE_ASSETS.espressoShot,
    alt: 'دبل اسپرسو در فنجان چینی شیاردار روی سنگ تراورتن و میز بلوط کافه فلورانس',
    captionFa: 'اسپرسوی اصیل با کرمای طلایی',
    captionEn: 'Double Espresso Crema',
    spanClass: 'lg:col-span-3 lg:row-span-1 aspect-[4/3] lg:aspect-auto',
  },
  {
    id: 'gal-latte',
    src: FLORENCE_ASSETS.cafeLatte,
    alt: 'کافه لاته با لاته آرت رزتا در فنجان سفید و زیرفنجانی سبز کاج روی میز بلوط',
    captionFa: 'تلاقی اسپرسو و شیر ابریشمی',
    captionEn: 'Velvet Rosetta',
    spanClass: 'lg:col-span-3 lg:row-span-1 aspect-[4/3] lg:aspect-auto',
  },
  {
    id: 'gal-cold-brew',
    src: FLORENCE_ASSETS.icedColdBrew,
    alt: 'کلد برو تخصصی در لیوان کریستالی شیاردار روی سنگ سفید و میز بلوط در نور پنجره‌های قوسی',
    captionFa: 'کلد بروی ۱۶ ساعته با یخ شفاف',
    captionEn: 'Signature Cold Brew',
    spanClass: 'lg:col-span-3 lg:row-span-1 aspect-[4/3] lg:aspect-auto',
  },
  {
    id: 'gal-lotus',
    src: FLORENCE_ASSETS.lotusCheesecake,
    alt: 'چیزکیک کاراملی لوتوس در بشقاب سرامیکی روشن با چنگال برنجی در فضای سبز کافه فلورانس',
    captionFa: 'چیزکیک کاراملی لوتوس',
    captionEn: 'Florentine Patisserie',
    spanClass: 'lg:col-span-3 lg:row-span-1 aspect-[4/3] lg:aspect-auto',
  },
];

export const Gallery: React.FC = () => {
  return (
    <section
      id="gallery-section"
      className="relative border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-3 flex items-center text-sm text-[var(--accent-active)]">
              <span dir="ltr" className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)] sm:text-[15px]">
                Visual Journal
              </span>
            </div>
            <h2 className="font-display-fa text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
              نگارخانه لحظه‌های فلورانس
            </h2>
            <p className="mt-2.5 text-[15px] font-medium text-[var(--text-secondary)] sm:text-base">
              قاب‌هایی از عطر دانه تازه، ابزارهای دم‌آوری و هنر شیرینی‌پزی در نور گرم کافه.
            </p>
          </div>
          <span dir="ltr" className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)]">
            THE ART OF COFFEE
          </span>
        </motion.div>

        {/* Responsive Gallery Grid: 1 col mobile, balanced 2-col tablet, asymmetric bento desktop */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[235px]">
          {GALLERY_PHOTOS.map((tile, idx) => {
            const isHeroTile = tile.id === 'gal-pour';
            return (
              <motion.figure
                key={tile.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--bg-surface)] shadow-[var(--card-shadow)] transition-colors hover:border-[var(--window-accent)] ${tile.spanClass}`}
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    isHeroTile ? 'object-[50%_22%]' : 'object-center'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1714]/92 via-[#0D1714]/38 to-transparent" />
                <figcaption
                  className={`pointer-events-none absolute right-4 bottom-3.5 left-4 flex min-w-0 ${
                    isHeroTile
                      ? 'flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-3'
                      : 'flex-col items-start gap-0.5'
                  }`}
                >
                  <span className="max-w-full text-[13px] leading-snug font-semibold text-[#EFF3F0] sm:text-[13.5px]">
                    {tile.captionFa}
                  </span>
                  <span
                    dir="ltr"
                    className="font-editorial-en max-w-full truncate text-[12.5px] font-medium text-[#72CCC2] sm:text-sm"
                  >
                    {tile.captionEn}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
