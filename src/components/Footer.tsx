import React from 'react';
import { ArrowUp, Clock, CreditCard, Instagram, Landmark, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { FLORENCE_ASSETS } from '../data/assets';
import type { SubCategoryId } from '../data/categories';

export type FooterQuickFilter = 'all_menu' | 'drinks' | 'coffee_hot_cold' | 'cold_coffee' | 'cheesecake';

interface FooterProps {
  onSelectCategoryLink?: (sub: SubCategoryId) => void;
  onQuickFilter?: (filter: FooterQuickFilter) => void;
}

/**
 * Editable Cafe Contact & Social Details — update with final verified info when ready.
 */
export const CAFE_INFO = {
  address: 'نشانی کافه فلورانس (قابل ویرایش در تنظیمات)',
  hours: 'همه‌روزه از ۸ صبح تا ۱۱ شب (ساعات کاری قابل ویرایش)',
  phone: 'شماره تماس کافه (قابل ویرایش)',
  instagramLabel: '@florence.coffeehouse',
  instagramUrl: '#footer-section',
  mapUrl: '',
};

export const Footer: React.FC<FooterProps> = ({
  onSelectCategoryLink,
  onQuickFilter,
}) => {

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuickJump = (filter: FooterQuickFilter, fallbackSub: SubCategoryId) => {
    if (onQuickFilter) {
      onQuickFilter(filter);
    } else if (onSelectCategoryLink) {
      onSelectCategoryLink(fallbackSub);
    }
    scrollToSection('menu-section');
  };

  return (
    <footer
      id="footer-section"
      className="relative border-t border-[var(--border-subtle)] pt-16 pb-10 transition-colors duration-300 sm:pt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Top Footer Row: Large Crisp Brand Logo + Trust & Payment Gateway Windows */}
        <div className="mb-14 flex flex-col items-start justify-between gap-7 border-b border-[var(--border-subtle)] pb-12 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex flex-1 flex-col items-start">
            <a
              href="#hero-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero-section');
              }}
              aria-label="لوگوی کافه فلورانس — بازگشت به بالا"
              className="relative block aspect-[17/7] w-[240px] max-w-full overflow-hidden rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] sm:w-[290px] lg:w-[370px] xl:w-[410px]"
            >
              <img
                src={FLORENCE_ASSETS.brandLogo}
                alt="لوگوی کافه فلورانس — CAFE FLORENCE"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute top-1/2 left-1/2 block h-auto w-[120.5%] max-w-none -translate-x-1/2 -translate-y-1/2 mix-blend-multiply"
              />
            </a>
            <p className="mt-3 max-w-md text-[14.5px] leading-[1.85] font-medium text-[var(--text-secondary)] sm:max-w-lg sm:text-[15.5px] lg:mt-4 lg:max-w-2xl lg:text-[17px]">
              فضایی گرم برای تجربه قهوه‌های تخصصی، نوشیدنی‌های تازه و لحظه‌هایی به‌یادماندنی.
            </p>
          </div>

          {/* Three Clean Trust & Payment Gateway Window Slots (eNAMAD & Bank Gateways) */}
          <div
            aria-label="نماد اعتماد و درگاه‌های پرداخت بانکی"
            className="grid w-full shrink-0 grid-cols-3 gap-3 sm:flex sm:w-auto sm:items-center sm:gap-3.5"
          >
            <div className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[var(--window-border)] bg-[#fcf8ef] p-3 text-center shadow-[0_6px_20px_rgba(27,75,60,0.06)] transition-all duration-200 hover:border-[var(--window-border-strong)] hover:shadow-[0_10px_26px_rgba(27,75,60,0.10)] sm:h-[104px] sm:w-[104px] lg:h-[112px] lg:w-[112px]">
              <ShieldCheck className="h-8 w-8 text-[var(--accent-primary)] lg:h-9 lg:w-9" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-xs font-bold leading-tight text-[var(--text-primary)] lg:text-[13px]">
                اینماد
              </span>
            </div>

            <div className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[var(--window-border)] bg-[#fcf8ef] p-3 text-center shadow-[0_6px_20px_rgba(27,75,60,0.06)] transition-all duration-200 hover:border-[var(--window-border-strong)] hover:shadow-[0_10px_26px_rgba(27,75,60,0.10)] sm:h-[104px] sm:w-[104px] lg:h-[112px] lg:w-[112px]">
              <Landmark className="h-8 w-8 text-[var(--accent-primary)] lg:h-9 lg:w-9" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-xs font-bold leading-tight text-[var(--text-primary)] lg:text-[13px]">
                درگاه بانکی
              </span>
            </div>

            <div className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[var(--window-border)] bg-[#fcf8ef] p-3 text-center shadow-[0_6px_20px_rgba(27,75,60,0.06)] transition-all duration-200 hover:border-[var(--window-border-strong)] hover:shadow-[0_10px_26px_rgba(27,75,60,0.10)] sm:h-[104px] sm:w-[104px] lg:h-[112px] lg:w-[112px]">
              <CreditCard className="h-8 w-8 text-[var(--accent-primary)] lg:h-9 lg:w-9" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-xs font-bold leading-tight text-[var(--text-primary)] lg:text-[13px]">
                پرداخت امن
              </span>
            </div>
          </div>
        </div>

        {/* Three Balanced Columns */}
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Closing Editorial Quote */}
          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-5">
            <h2 className="font-display-fa max-w-md text-xl leading-[1.52] font-bold text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem]">
              بعضی لحظه‌ها، با طعم قهوه ماندگار می‌شوند.
            </h2>
            <p className="mt-3 max-w-sm text-[14.5px] leading-[1.9] font-medium text-[var(--text-secondary)]">
              در فلورانس، بهانه‌ای برای مکث، آرامش و لذت بردن از طعم لحظه‌ها پیدا کن.
            </p>
          </div>

          {/* Column 2: Quick Access Links */}
          <nav aria-label="دسترسی سریع فوتر" className="lg:col-span-3">
            <h3 className="mb-4 text-[18px] leading-[18px] font-semibold text-[var(--accent-active)]">دسترسی سریع</h3>
            <ul className="space-y-3 text-sm font-medium text-[var(--text-secondary)]">
              <li>
                <button
                  type="button"
                  onClick={() => handleQuickJump('drinks', 'all')}
                  className="inline-flex min-h-[28px] cursor-pointer items-center text-right transition-colors duration-200 hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                >
                  منوی نوشیدنی‌ها
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleQuickJump('coffee_hot_cold', 'hot_coffee')}
                  className="inline-flex min-h-[28px] cursor-pointer items-center text-right transition-colors duration-200 hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                >
                  قهوه‌های گرم و سرد
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleQuickJump('cold_coffee', 'cold_coffee')}
                  className="inline-flex min-h-[28px] cursor-pointer items-center text-right transition-colors duration-200 hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                >
                  نوشیدنی‌های سرد
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleQuickJump('cheesecake', 'cheesecake')}
                  className="inline-flex min-h-[28px] cursor-pointer items-center text-right transition-colors duration-200 hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                >
                  چیزکیک‌های فلورانس
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('combos-section')}
                  className="inline-flex min-h-[28px] cursor-pointer items-center text-right transition-colors duration-200 hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                >
                  ترکیب‌های پیشنهادی
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('reservation-section')}
                  className="inline-flex min-h-[28px] cursor-pointer items-center text-right transition-colors duration-200 hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                >
                  رزرو میز آنلاین
                </button>
              </li>
            </ul>
          </nav>

          {/* Column 3: Contact & Hours */}
          <div className="lg:col-span-4">
            <h3 className="mb-4 text-[18px] leading-[20px] font-semibold text-[var(--accent-active)]">ارتباط با ما</h3>
            <ul className="space-y-3 text-sm font-medium text-[var(--text-secondary)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-active)]" strokeWidth={1.75} />
                <span>{CAFE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-active)]" strokeWidth={1.75} />
                <span>{CAFE_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-active)]"
                  strokeWidth={1.75}
                />
                <a
                  href={CAFE_INFO.instagramUrl}
                  dir="ltr"
                  className="font-semibold transition-colors duration-200 hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                >
                  {CAFE_INFO.instagramLabel}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-active)]" strokeWidth={1.75} />
                <span>{CAFE_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row + Subtle Scroll-to-Top Corner Icon */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-7 text-[13px] font-medium text-[var(--text-muted)] sm:flex-row">
          <span>تمام حقوق این وب‌سایت محفوظ است.</span>

          <div className="flex items-center gap-3">
            <span
              dir="ltr"
              className="font-editorial-en text-[13px] tracking-[0.18em] text-[var(--accent-active)] not-italic sm:text-sm"
            >
              © FLORENCE COFFEE HOUSE
            </span>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="بازگشت به بالای صفحه"
              title="بازگشت به بالای صفحه"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-[1.5px] border-[var(--window-border)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--window-border-strong)] hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
            >
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
