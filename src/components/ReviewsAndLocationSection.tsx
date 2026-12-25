import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Coffee,
  ExternalLink,
  Instagram,
  MapPin,
  MessageSquarePlus,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import { formatPersianNumber, toPersianDigits } from '../utils/persian';
import { CAFE_INFO } from './Footer';

interface GuestReview {
  id: string;
  author: string;
  rating: number;
  favoriteItem: string;
  comment: string;
  dateLabel: string;
}

const REVIEWS_STORAGE_KEY = 'florence_guest_reviews_v1';

const INITIAL_SAMPLE_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'مهسا کاظمی',
    rating: 5,
    favoriteItem: 'کافه لاته و چیزکیک پسته',
    comment:
      'نور طبیعی و رنگ سبز دیوارها حس آرامش عجیبی می‌دهد. چیزکیک پسته تازه و متعادل بود و شیرینی‌اش اصلاً دل را نمی‌زد.',
    dateLabel: 'تجربه نمونه',
  },
  {
    id: 'rev-2',
    author: 'آرش نادری',
    rating: 5,
    favoriteItem: 'کلد برو',
    comment:
      'برای کار با لپ‌تاپ و یک قهوه باکیفیت آمدم. کلد برو اسیدیته خیلی ملایمی داشت و برخورد تیم کافه هم صمیمی و دقیق بود.',
    dateLabel: 'تجربه نمونه',
  },
  {
    id: 'rev-3',
    author: 'نیلوفر رضایی',
    rating: 5,
    favoriteItem: 'آیس کارامل لاته و چیزکیک لوتوس',
    comment:
      'ترکیب کارامل شور و چیزکیک لوتوس عالی بود. بسته‌بندی و نحوه سرو خیلی باسلیقه است و حتماً دوباره سر می‌زنم.',
    dateLabel: 'تجربه نمونه',
  },
];

function loadCustomReviews(): GuestReview[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GuestReview[]) : [];
  } catch {
    return [];
  }
}

function getInitialChar(name: string): string {
  const trimmed = name.trim();
  return trimmed.length > 0 ? trimmed[0] : 'ف';
}

export const ReviewsAndLocationSection: React.FC = () => {
  const [customReviews, setCustomReviews] = useState<GuestReview[]>(() => loadCustomReviews());
  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [favoriteItem, setFavoriteItem] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(customReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [customReviews]);

  const allReviews = [...customReviews, ...INITIAL_SAMPLE_REVIEWS];
  const featuredReview = allReviews[0];
  const stackedReviews = allReviews.slice(1, 3);
  const extraReviews = allReviews.slice(3, 6);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanComment = comment.trim();
    if (!cleanAuthor || !cleanComment) {
      setFormError('لطفاً نام و متن نظر خود را وارد کنید.');
      return;
    }
    setFormError('');
    const now = new Date();
    const newReview: GuestReview = {
      id: `rev-custom-${Date.now()}`,
      author: cleanAuthor,
      rating,
      favoriteItem: favoriteItem.trim() || 'مهمان فلورانس',
      comment: cleanComment,
      dateLabel: toPersianDigits(
        now.toLocaleDateString('fa-IR', { month: 'short', day: 'numeric' })
      ),
    };
    setCustomReviews((prev) => [newReview, ...prev].slice(0, 12));
    setAuthor('');
    setFavoriteItem('');
    setComment('');
    setRating(5);
    setFormOpen(false);
  };

  const mapQuery = encodeURIComponent('Florence Coffee House');
  const googleMapsHref =
    CAFE_INFO.mapUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const neshanHref = `https://neshan.org/maps?search=${mapQuery}`;
  const baladHref = `https://balad.ir/search?query=${mapQuery}`;

  return (
    <section
      id="reviews-location-section"
      className="relative border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* ========================
            PART 1: Guestbook Notes
            ======================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-3 flex items-center text-sm text-[var(--accent-active)]">
              <span
                dir="ltr"
                className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)] sm:text-[15px]"
              >
                Guestbook Notes
              </span>
            </div>
            <h2 className="font-display-fa text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
              دفتر یادداشت مهمانان
            </h2>
            <p className="mt-2.5 max-w-xl text-[15px] font-medium text-[var(--text-secondary)] sm:text-base">
              لحظه‌ها و طعم‌هایی که مهمانان فلورانس از حضور در کافه نوشته‌اند.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFormOpen((prev) => !prev)}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg)] px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-[var(--window-accent)] transition-colors hover:bg-[var(--window-btn-bg)] hover:text-[var(--window-btn-text)] sm:self-auto"
          >
            <MessageSquarePlus className="h-4 w-4 shrink-0" />
            <span>{formOpen ? 'بستن فرم یادداشت' : 'ثبت یادداشت جدید'}</span>
          </button>
        </motion.div>

        {/* Inline Postcard Review Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmitReview}
            className="florence-card mb-8 rounded-2xl border-[1.5px] border-[var(--window-border-strong)] bg-[#FFFDFA] p-5 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--window-border)] pb-3">
              <h3 className="font-display-fa text-base font-bold text-[var(--window-text)]">
                برگ یادداشت شما در دفتر فلورانس
              </h3>
              <div className="flex items-center gap-1" role="group" aria-label="امتیاز از ۱ تا ۵">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`امتیاز ${formatPersianNumber(value)} ستاره`}
                    className="cursor-pointer p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        value <= rating
                          ? 'fill-[var(--accent-warm)] text-[var(--accent-warm)]'
                          : 'text-[var(--window-border-strong)]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="نام شما"
                className="h-11 w-full rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3.5 text-sm text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
              />
              <input
                type="text"
                value={favoriteItem}
                onChange={(e) => setFavoriteItem(e.target.value)}
                placeholder="نوشیدنی یا چیزکیک محبوب (اختیاری)"
                className="h-11 w-full rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3.5 text-sm text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
              />
            </div>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="نظر کوتاه شما درباره کیفیت قهوه، چیزکیک یا فضای کافه..."
              className="mt-4 w-full rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3.5 py-2.5 text-sm text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
            />
            {formError && <p className="mt-2 text-[13px] font-semibold text-red-700">{formError}</p>}
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="min-h-[42px] cursor-pointer rounded-xl bg-[var(--window-btn-bg)] px-6 py-2 text-[13px] font-semibold text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)]"
              >
                ثبت در دفتر مهمانان
              </button>
            </div>
          </form>
        )}

        {/* Creative Asymmetric Guestbook Layout: Featured Emerald Note + Layered Tasting Notes */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Featured Deep Forest-Green Guest Quote Card */}
          {featuredReview && (
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-[1.5px] border-[#163D2F] bg-[#163D2F] p-6 text-[#F6F1E6] shadow-[0_18px_46px_rgba(22,61,47,0.22)] sm:p-8 lg:col-span-5"
            >
              {/* Soft Arched Botanical Watermark Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 h-44 w-44 rounded-full border border-[#72CCC2]/18"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-52 rounded-full border border-white/10"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${formatPersianNumber(featuredReview.rating)} از ۵ ستاره`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < featuredReview.rating
                            ? 'fill-[#E2BE84] text-[#E2BE84]'
                            : 'text-white/25'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#B8D7CC]">
                    {featuredReview.dateLabel}
                  </span>
                </div>

                {/* Oversized Editorial Quotation Mark */}
                <span
                  aria-hidden="true"
                  className="font-display-fa mt-4 block text-5xl leading-none text-[#72CCC2]/45 select-none"
                >
                  «
                </span>

                <p className="font-display-fa mt-1 text-lg leading-[1.95] font-medium text-[#FAF7F0] sm:text-[1.28rem]">
                  {featuredReview.comment}
                </p>
              </div>

              <div className="relative z-10 mt-8 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#72CCC2]/45 bg-white/10 font-display-fa text-base font-bold text-[#F6F1E6]">
                    {getInitialChar(featuredReview.author)}
                  </span>
                  <div>
                    <p className="font-display-fa text-sm font-bold text-white sm:text-base">
                      {featuredReview.author}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9CD8CE]">
                      <Coffee className="h-3.5 w-3.5 shrink-0" />
                      <span>{featuredReview.favoriteItem}</span>
                    </p>
                  </div>
                </div>
                <span
                  dir="ltr"
                  className="font-editorial-en hidden text-xs tracking-[0.18em] text-[#9CD8CE]/80 sm:inline"
                >
                  GUEST NOTE
                </span>
              </div>
            </motion.article>
          )}

          {/* Right Column (RTL End): Stacked Tactile Postcard Notes */}
          <div className="flex flex-col gap-5 lg:col-span-7 lg:gap-6">
            {stackedReviews.map((review, idx) => {
              const isWarmTint = idx % 2 === 1;
              return (
                <motion.article
                  key={review.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: 0.06 * (idx + 1), ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border-[1.5px] border-[var(--window-border)] p-5 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--window-accent)] sm:p-6 ${
                    isWarmTint ? 'bg-[#F5EFE1]' : 'bg-[#FFFDFA]'
                  }`}
                >
                  {/* Subtle Corner Stamp Accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-5 font-display-fa text-5xl leading-none text-[var(--window-accent)]/12 select-none"
                  >
                    «
                  </span>

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[var(--window-border)] font-display-fa text-sm font-bold ${
                          isWarmTint
                            ? 'bg-[#1E5C45] text-white'
                            : 'bg-[var(--window-bg-alt)] text-[var(--window-accent)]'
                        }`}
                      >
                        {getInitialChar(review.author)}
                      </span>
                      <div>
                        <p className="font-display-fa text-sm font-bold text-[var(--window-text)] sm:text-base">
                          {review.author}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2 text-xs font-medium text-[var(--window-text-muted)]">
                          <span>{review.dateLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className="inline-flex items-center gap-0.5"
                            aria-label={`${formatPersianNumber(review.rating)} از ۵ ستاره`}
                          >
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${
                                  i < review.rating
                                    ? 'fill-[var(--accent-warm)] text-[var(--accent-warm)]'
                                    : 'text-[var(--window-border-strong)]'
                                }`}
                              />
                            ))}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="relative z-10 mt-4 text-[14.5px] leading-[1.95] font-medium text-[var(--window-text-secondary)] sm:text-[15.5px]">
                    {review.comment}
                  </p>

                  <div className="relative z-10 mt-4 flex items-center justify-between gap-3 border-t border-dashed border-[var(--window-border)] pt-3 text-[12.5px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--window-accent)]">
                      <Coffee className="h-3.5 w-3.5 shrink-0" />
                      <span>انتخاب محبوب: {review.favoriteItem}</span>
                    </span>
                    <span
                      dir="ltr"
                      className="font-editorial-en text-[11px] tracking-[0.14em] text-[var(--window-text-muted)]"
                    >
                      FLORENCE
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Additional User-Submitted Reviews (when > 3 exist) */}
        {extraReviews.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {extraReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[var(--window-border)] bg-[#FFFDFA] p-5 shadow-[var(--card-shadow)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--window-border)] bg-[var(--window-bg-alt)] font-display-fa text-xs font-bold text-[var(--window-accent)]">
                        {getInitialChar(review.author)}
                      </span>
                      <span className="font-display-fa text-sm font-bold text-[var(--window-text)]">
                        {review.author}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[var(--window-text-muted)]">
                      {review.dateLabel}
                    </span>
                  </div>
                  <p className="mt-3.5 text-[14.5px] leading-[1.9] font-medium text-[var(--window-text-secondary)]">
                    {review.comment}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-dashed border-[var(--window-border)] pt-3 text-[12.5px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--window-accent)]">
                    <Coffee className="h-3.5 w-3.5 shrink-0" />
                    <span>{review.favoriteItem}</span>
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < review.rating
                            ? 'fill-[var(--accent-warm)] text-[var(--accent-warm)]'
                            : 'text-[var(--window-border-strong)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* ========================
            PART 2: Visit & Location
            ======================== */}
        <div
          id="location-section"
          className="mt-16 border-t border-[var(--border-subtle)] pt-16 sm:mt-20 sm:pt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end"
          >
            <div>
              <div className="mb-3 flex items-center text-sm text-[var(--accent-active)]">
                <span
                  dir="ltr"
                  className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)] sm:text-[15px]"
                >
                  Visit Florence
                </span>
              </div>
              <h2 className="font-display-fa text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
                موقعیت و دیدار در فلورانس
              </h2>
              <p className="mt-2.5 max-w-xl text-[15px] font-medium text-[var(--text-secondary)] sm:text-base">
                نشانی، ساعات پذیرایی و دسترسی سریع به نقشه برای رسیدن آسان‌تر به کافه.
              </p>
            </div>

            <span
              dir="ltr"
              className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)]"
            >
              FIND OUR TABLE
            </span>
          </motion.div>

          {/* Single Unified Two-Panel Architectural Card */}
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] shadow-[var(--card-shadow)] lg:grid-cols-12">
            {/* Contact Information Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:border-l-[1.5px] lg:border-[var(--window-border)]">
              <div>
                <h3 className="font-display-fa text-xl font-bold text-[var(--window-text)]">
                  اطلاعات تماس و حضور
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed font-medium text-[var(--window-text-secondary)] sm:text-sm">
                  اطلاعات این بخش به‌صورت نمونه قرار داده شده و پس از نهایی‌شدن نشانی دقیق به‌روزرسانی می‌شود.
                </p>

                <ul className="mt-6 space-y-4 text-sm font-medium text-[var(--window-text)]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--window-border)] bg-[var(--window-bg-alt)] text-[var(--window-accent)]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[var(--window-text-muted)]">
                        نشانی
                      </span>
                      <span className="leading-relaxed font-semibold">{CAFE_INFO.address}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--window-border)] bg-[var(--window-bg-alt)] text-[var(--window-accent)]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[var(--window-text-muted)]">
                        ساعات کاری
                      </span>
                      <span className="leading-relaxed font-semibold">{CAFE_INFO.hours}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--window-border)] bg-[var(--window-bg-alt)] text-[var(--window-accent)]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[var(--window-text-muted)]">
                        تماس تلفنی
                      </span>
                      <span className="leading-relaxed font-semibold">{CAFE_INFO.phone}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--window-border)] bg-[var(--window-bg-alt)] text-[var(--window-accent)]">
                      <Instagram className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[var(--window-text-muted)]">
                        اینستاگرام
                      </span>
                      <a
                        href={CAFE_INFO.instagramUrl}
                        dir="ltr"
                        className="font-semibold text-[var(--window-accent)] transition-colors hover:text-[var(--window-text)]"
                      >
                        {CAFE_INFO.instagramLabel}
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Quick Directions Trio */}
              <div className="mt-8 border-t border-[var(--window-border)] pt-5">
                <span className="mb-3 flex items-center gap-1.5 text-[13px] font-bold text-[var(--window-text-secondary)]">
                  <Navigation className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                  <span>مسیریابی سریع</span>
                </span>
                <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
                  <a
                    href={googleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[var(--window-btn-bg)] px-3 py-2 text-[13px] font-semibold whitespace-nowrap text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)]"
                  >
                    <span>گوگل‌مپ</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                  <a
                    href={neshanHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg)] px-3 py-2 text-[13px] font-semibold whitespace-nowrap text-[var(--window-text)] transition-colors hover:border-[var(--window-btn-bg)] hover:text-[var(--window-accent)]"
                  >
                    <span>نشان</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                  <a
                    href={baladHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg)] px-3 py-2 text-[13px] font-semibold whitespace-nowrap text-[var(--window-text)] transition-colors hover:border-[var(--window-btn-bg)] hover:text-[var(--window-accent)]"
                  >
                    <span>بلد</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Edge-to-Edge Botanical Map Panel */}
            <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden border-t-[1.5px] border-[var(--window-border)] bg-[#ECE7DA] sm:min-h-[360px] lg:col-span-7 lg:border-t-0">
              <svg
                viewBox="0 0 800 460"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <rect width="800" height="460" fill="#EAE4D6" />
                {/* Soft Park Blocks */}
                <rect x="46" y="42" width="175" height="115" rx="18" fill="#CEDFCF" />
                <rect x="575" y="265" width="190" height="145" rx="18" fill="#CEDFCF" />
                <rect x="520" y="34" width="145" height="82" rx="14" fill="#D8E4D9" />
                <rect x="75" y="295" width="120" height="90" rx="14" fill="#D8E4D9" />
                {/* Secondary Streets */}
                <g stroke="#FAF6EC" strokeWidth="11" strokeLinecap="round" fill="none">
                  <path d="M-20 185 L820 150" />
                  <path d="M-20 340 L820 315" />
                  <path d="M250 -20 L225 480" />
                  <path d="M510 -20 L548 480" />
                </g>
                {/* Main Boulevards */}
                <g stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" fill="none">
                  <path d="M-20 248 C190 232, 360 242, 820 220" />
                  <path d="M392 -20 C397 160, 415 280, 430 480" />
                </g>
                {/* Crisp Emerald Road Guidelines */}
                <g stroke="#1E5C45" strokeOpacity="0.16" strokeWidth="1.5" fill="none">
                  <path d="M-20 248 C190 232, 360 242, 820 220" />
                  <path d="M392 -20 C397 160, 415 280, 430 480" />
                </g>
              </svg>

              {/* Centered Location Pin */}
              <div className="relative z-10 my-auto flex flex-col items-center px-4 py-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-24 w-24 rounded-full border border-[#1E5C45]/25 bg-[#1E5C45]/8"
                />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-[2.5px] border-white bg-[#1E5C45] text-white shadow-[0_14px_32px_rgba(30,92,69,0.38)]">
                  <MapPin className="h-6 w-6" />
                </div>
                <span className="mt-3 rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-4 py-1.5 font-display-fa text-xs font-bold text-[var(--window-text)] shadow-sm">
                  کافه فلورانس
                </span>
              </div>

              {/* Integrated Bottom Caption Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)]/94 px-5 py-3 text-[13px] font-medium text-[var(--window-text-secondary)] backdrop-blur-sm">
                <span>پیش‌نمایش نقشه — با ثبت نشانی دقیق به‌روزرسانی می‌شود.</span>
                <a
                  href={googleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold whitespace-nowrap text-[var(--window-accent)] hover:underline"
                >
                  <span>مشاهده در گوگل‌مپ</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
