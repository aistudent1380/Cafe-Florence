import React from 'react';
import { motion } from 'framer-motion';
import { FLORENCE_ASSETS } from '../data/assets';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about-section"
      className="relative border-t border-[var(--border-subtle)] py-16 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Editorial Prose Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-6"
        >
          <div>
            <div className="mb-4 flex items-center text-sm text-[var(--accent-active)]">
              <span
                dir="ltr"
                className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)] sm:text-[15px]"
              >
                A Moment of Coffee
              </span>
            </div>

            <h2 className="font-display-fa text-2xl leading-[1.45] font-bold text-[var(--text-primary)] sm:text-4xl">
              فراتر از یک فنجان قهوه
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.98] font-medium text-[var(--text-secondary)] sm:text-[16.5px]">
              <p>
                کافه فلورانس جایی است که عطر قهوه تازه، نور طبیعی پنجره‌های قوسی و آرامش فضای سبز
                کنار هم جمع شده‌اند تا وسط شلوغی روز، مکثی گرم و به‌یادماندنی برای شما بسازند. ما
                باور داریم که جزئیات کوچک — از انتخاب دانه تا دمای دقیق آب و بافت ابریشمی شیر —
                یک نوشیدنی ساده را به تجربه‌ای ماندگار تبدیل می‌کند.
              </p>
              <p>
                قلب فلورانس، بار و آشپزخانه روباز ماست؛ جایی که عصاره‌گیری اسپرسوهای تخصصی،
                دم‌آوری‌های دستی، دمنوش‌های گیاهی و آماده‌سازی روزانه چیزکیک‌ها با پنیر ماسکارپونه،
                پسته برشته ایرانی، کرم لوتوس و شکلات تلخ بلژیکی جلوی چشم شما انجام می‌شود.
              </p>
              <p>
                چه برای یک قرار کاری آرام، مطالعه در کنار پنجره، یا عصرانه‌ای صمیمی با دوستان در
                حیاط سرسبز کافه به فلورانس بیایید، همیشه یک فنجان گرم و میزی آرام منتظر شماست.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
            <div>
              <span className="block text-[13px] font-bold text-[var(--accent-active)]">
                برشته‌کاری تخصصی
              </span>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-[var(--text-primary)]">
                دانه‌های تازه عربیکا با پروفایل طعم متعادل و معطر
              </p>
            </div>
            <div>
              <span className="block text-[13px] font-bold text-[var(--accent-active)]">
                بار و آشپزخانه روباز
              </span>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-[var(--text-primary)]">
                دم‌آوری دقیق و آماده‌سازی تازه همه سفارش‌ها پیش چشم شما
              </p>
            </div>
            <div>
              <span className="block text-[13px] font-bold text-[var(--accent-active)]">
                چیزکیک‌های دست‌ساز
              </span>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-[var(--text-primary)]">
                تهیه روزانه با پنیر ماسکارپونه و مواد اولیه اصیل
              </p>
            </div>
          </div>
        </motion.div>

        {/* New Open Kitchen & Espresso Bar Photography Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative h-full overflow-hidden rounded-2xl border-[1.5px] border-[var(--window-border)] bg-[#182A23] shadow-md">
            <img
              src={FLORENCE_ASSETS.aboutKitchen}
              alt="بار قهوه و آشپزخانه روباز کافه فلورانس شامل دستگاه اسپرسو، آسیاب‌ها، بخش دم‌آوری دستی، ویترین چیزکیک‌ها و قفسه‌های چوبی در فضای سبز و پنجره‌های قوسی"
              width={1024}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full min-h-[280px] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1714]/88 via-[#0D1714]/18 to-transparent" />
            <div className="pointer-events-none absolute right-5 bottom-4 left-5 flex items-center justify-between gap-3 text-[13px] font-semibold text-[#EFF3F0]">
              <span>بار قهوه و آشپزخانه روباز فلورانس</span>
              <span dir="ltr" className="font-editorial-en text-sm font-medium text-[#72CCC2]">
                Open Bar & Kitchen
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
