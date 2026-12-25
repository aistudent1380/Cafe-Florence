import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  CalendarDays,
  Clock,
  Coffee,
  Home as HomeIcon,
  Image as ImageIcon,
  Info,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  Sparkles,
  Star,
  User,
  X,
} from 'lucide-react';
import { FLORENCE_ASSETS } from '../data/assets';
import type { SubCategoryId } from '../data/categories';
import { formatPersianNumber } from '../utils/persian';

interface NavbarProps {
  onSelectCategoryLink: (subCategory: SubCategoryId) => void;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  cartCount: number;
  hasProfileName?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectCategoryLink,
  onOpenCart,
  onOpenProfile,
  cartCount,
  hasProfileName = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMenuShortcut = (subCategory: SubCategoryId) => {
    setMobileOpen(false);
    onSelectCategoryLink(subCategory);
    const el = document.getElementById('menu-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
    <header
      style={{
        backgroundColor: scrolled ? 'var(--nav-bg)' : 'var(--bg-surface)',
      }}
      className="fixed top-0 right-0 left-0 z-40 border-b border-[var(--border-subtle)] shadow-[0_2px_18px_rgba(12,28,22,0.06)] backdrop-blur-md transition-colors duration-300"
    >
      {/* Top Tier: Logo (RTL Right / Centered <lg), Profile Icon & Solid Emerald Pill Cart (RTL Left) */}
      <div className="relative mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-6 sm:px-6 lg:px-8">
        {/* Right Zone (RTL Start): Hamburger (<lg) + Tightly-Framed FLORENCE Logo */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'بستن فهرست' : 'باز کردن فهرست'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] transition-colors hover:border-[var(--window-border-strong)] hover:bg-[var(--window-bg-alt)] hover:text-[var(--window-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] sm:h-[42px] sm:w-auto sm:gap-1.5 sm:px-3.5 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4 shrink-0" /> : <Menu className="h-4 w-4 shrink-0" />}
            <span className="hidden text-xs font-bold sm:inline">فهرست</span>
          </button>

          {/* Theme-Adaptive Logo: Centered on Mobile/Tablet (<lg), Right on Desktop (lg+) */}
          <a
            href="#hero-section"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero-section');
            }}
            aria-label="بازگشت به بالای صفحه — کافه فلورانس"
            className="group block aspect-[17/7] w-[108px] shrink-0 overflow-hidden rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] min-[400px]:w-[124px] sm:w-[144px] lg:relative lg:w-[152px] max-lg:absolute max-lg:top-1/2 max-lg:left-1/2 max-lg:-translate-x-1/2 max-lg:-translate-y-1/2"
          >
            <img
              src={FLORENCE_ASSETS.brandLogo}
              alt="لوگوی کافه فلورانس — CAFE FLORENCE"
              width={1024}
              height={1024}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute top-1/2 left-1/2 block h-auto w-[120.5%] max-w-none -translate-x-1/2 -translate-y-1/2 mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>
        </div>

        {/* Left Zone (RTL End): Unified Box on Mobile (<sm), Separate Profile + Order Boxes on sm+ */}
        <div className="flex shrink-0 items-center max-sm:h-9 max-sm:gap-0 max-sm:overflow-hidden max-sm:rounded-lg max-sm:bg-[var(--window-btn-bg)] sm:gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenProfile();
            }}
            aria-label="باز کردن پروفایل شخصی"
            title="پروفایل شخصی"
            className="relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] max-sm:w-[38px] max-sm:text-[var(--window-btn-text)] max-sm:hover:bg-[var(--window-btn-hover)] sm:h-[42px] sm:w-[42px] sm:rounded-lg sm:border-[1.5px] sm:border-[var(--window-border)] sm:bg-[var(--window-bg)] sm:text-[var(--window-text)] sm:hover:border-[var(--window-border-strong)] sm:hover:bg-[var(--window-bg-alt)] sm:hover:text-[var(--window-accent)]"
          >
            <User className="h-[17px] w-[17px] shrink-0 sm:h-[18px] sm:w-[18px]" strokeWidth={1.85} />
            {hasProfileName && (
              <span
                aria-hidden="true"
                className="absolute top-2 left-1.5 h-1.5 w-1.5 rounded-full bg-white sm:top-1.5 sm:bg-[var(--window-accent)]"
              />
            )}
          </button>

          <span aria-hidden="true" className="h-4 w-px shrink-0 bg-white/25 sm:hidden" />

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCart();
            }}
            aria-label="باز کردن ثبت سفارش"
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold whitespace-nowrap text-[var(--window-btn-text)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] max-sm:px-2.5 max-sm:hover:bg-[var(--window-btn-hover)] sm:h-[42px] sm:gap-2 sm:rounded-lg sm:bg-[var(--window-btn-bg)] sm:px-4 sm:hover:bg-[var(--window-btn-hover)]"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span className="hidden sm:inline">ثبت سفارش</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[var(--window-btn-text)] sm:text-[11px]">
              {formatPersianNumber(cartCount)}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Tier (Desktop lg+): Nav Links + Café Hours */}
      <div className="hidden border-t border-[var(--border-subtle)] lg:block">
        <div className="mx-auto flex h-12 max-w-[1280px] items-center justify-between gap-6 px-6 lg:px-8">
          {/* Clean Single-Line Nav Links */}
          <nav
            aria-label="ناوبری اصلی"
            className="flex items-center gap-4 text-[13px] font-semibold text-[var(--text-secondary)] xl:gap-5 xl:text-[13.5px]"
          >
              <button
                type="button"
                onClick={() => scrollToSection('hero-section')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                خانه
              </button>
              <button
                type="button"
                onClick={() => handleMenuShortcut('all')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                منوی کافه
              </button>
              <button
                type="button"
                onClick={() => handleMenuShortcut('hot_coffee')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                قهوه‌های گرم
              </button>
              <button
                type="button"
                onClick={() => handleMenuShortcut('cheesecake')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                چیزکیک‌ها
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('combos-section')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                ترکیب‌های ویژه
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('reservation-section')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                رزرو میز
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about-section')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                درباره فلورانس
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('reviews-location-section')}
                className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
              >
                نظرات و موقعیت
              </button>
            <button
              type="button"
              onClick={() => scrollToSection('footer-section')}
              className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
            >
              تماس با ما
            </button>
          </nav>

          {/* Left Utility: Subtle Café Hours */}
          <button
            type="button"
            onClick={() => scrollToSection('location-section')}
            className="hidden shrink-0 cursor-pointer items-center gap-2 text-[12.5px] font-semibold whitespace-nowrap text-[var(--text-muted)] transition-colors hover:text-[var(--accent-active)] xl:flex"
          >
            <Clock className="h-3.5 w-3.5 text-[var(--accent-active)]" strokeWidth={1.85} />
            <span>همه‌روزه ۸ صبح تا ۱۱ شب</span>
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        className="h-[2px] w-full origin-right"
        style={{
          scaleX,
          background: 'linear-gradient(to left, var(--accent-primary), var(--accent-secondary))',
        }}
      />
    </header>

      {/* Complete Mobile & Tablet Hamburger Drawer (فهرست کامل) */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="فهرست کافه فلورانس"
            className="fixed inset-0 z-50 flex justify-start lg:hidden"
          >
            {/* Dark Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0D1714]/75 backdrop-blur-sm"
            />

            {/* RTL Right-Anchored Full-Height Drawer */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="relative z-10 flex h-full w-full max-w-sm flex-col border-l-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] shadow-[0_24px_80px_rgba(4,10,8,0.45)]"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[var(--window-border)] px-5 py-4">
                <div>
                  <h2 className="font-display-fa text-lg font-bold text-[var(--window-text)]">
                    فهرست کافه فلورانس
                  </h2>
                  <p className="text-[12.5px] font-medium text-[var(--window-text-muted)]">
                    دسترسی سریع به منو و بخش‌های سایت
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="بستن فهرست"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text-secondary)] transition-colors hover:border-[var(--window-border-strong)] hover:text-[var(--window-text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Complete Directory */}
              <nav
                aria-label="فهرست موبایل و تبلت"
                className="flex-1 space-y-5 overflow-y-auto px-5 py-5"
              >
                {/* Site Sections */}
                <div>
                  <h3 className="mb-2.5 px-1 text-xs font-bold tracking-wide text-[var(--window-accent)]">
                    بخش‌های سایت
                  </h3>
                  <div className="flex flex-col divide-y divide-[var(--window-border)] rounded-xl border border-[var(--window-border)] bg-[var(--window-bg)] px-3.5">
                    <button
                      type="button"
                      onClick={() => scrollToSection('hero-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <HomeIcon className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>خانه</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Home
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMenuShortcut('all')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Coffee className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>منوی کافه</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Menu
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('combos-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Sparkles className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>ترکیب‌های ویژه</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Pairings
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('reservation-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <CalendarDays className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>رزرو میز</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Reservation
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('about-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Info className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>درباره فلورانس</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        About
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('reviews-location-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Star className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>نظرات مهمانان</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Reviews
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('location-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <MapPin className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>موقعیت و مسیریابی</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Location
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('gallery-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <ImageIcon className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>گالری فلورانس</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Gallery
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('footer-section')}
                      className="flex min-h-[46px] cursor-pointer items-center justify-between text-right text-sm font-semibold text-[var(--window-text)] hover:text-[var(--window-accent)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 shrink-0 text-[var(--window-accent)]" />
                        <span>تماس با ما</span>
                      </span>
                      <span dir="ltr" className="font-editorial-en text-[13px] text-[var(--window-text-muted)]">
                        Contact
                      </span>
                    </button>
                  </div>
                </div>
              </nav>

              {/* Drawer Footer: Quick Actions & Opening Hours */}
              <div className="border-t border-[var(--window-border)] bg-[var(--window-bg-alt)] px-5 py-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenCart();
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--window-btn-bg)] px-3 py-2 text-xs font-semibold text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                    <span>ثبت سفارش ({formatPersianNumber(cartCount)})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenProfile();
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg)] px-3 py-2 text-xs font-semibold text-[var(--window-text)] transition-colors hover:border-[var(--window-btn-bg)] hover:text-[var(--window-accent)]"
                  >
                    <User className="h-3.5 w-3.5 shrink-0" />
                    <span>پروفایل شخصی</span>
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--window-text-muted)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                  <span>پذیرایی همه‌روزه ۸ صبح تا ۱۱ شب</span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
