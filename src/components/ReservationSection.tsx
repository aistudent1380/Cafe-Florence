import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import { FLORENCE_ASSETS } from '../data/assets';
import type {
  CreateReservationInput,
  SeatingPreferenceId,
  TableReservation,
} from '../hooks/useReservations';
import type { UserProfile } from '../hooks/useUserProfile';
import { formatPersianNumber, toPersianDigits } from '../utils/persian';

interface ReservationSectionProps {
  profile: UserProfile;
  reservations: TableReservation[];
  onCreateReservation: (input: CreateReservationInput) => TableReservation;
  onCancelReservation: (id: string) => void;
}

const TIME_SLOTS = ['۱۰:۰۰', '۱۲:۳۰', '۱۵:۰۰', '۱۷:۳۰', '۱۹:۳۰', '۲۱:۰۰'];

const SEATING_OPTIONS: {
  id: SeatingPreferenceId;
  label: string;
  labelEn: string;
  description: string;
  image: string;
  alt: string;
}[] = [
  {
    id: 'window',
    label: 'کنار پنجره',
    labelEn: 'Window Seat',
    description: 'نور طبیعی صبح و عصر در کنار پنجره‌های قوسی و گیاهان سبز.',
    image: FLORENCE_ASSETS.seatingWindow,
    alt: 'میز چوبی دونفره کنار پنجره قوسی و گیاهان سبز در کافه فلورانس',
  },
  {
    id: 'quiet_indoor',
    label: 'فضای داخلی آرام',
    labelEn: 'Quiet Indoor',
    description: 'گوشه‌ای دنج با مبل مخملی سبز؛ ایده‌آل برای مطالعه و قرارهای آرام.',
    image: FLORENCE_ASSETS.seatingQuietIndoor,
    alt: 'گوشه آرام و دنج فضای داخلی کافه فلورانس با طاق سبز و مبل مخملی',
  },
  {
    id: 'outdoor',
    label: 'فضای باز',
    labelEn: 'Garden Patio',
    description: 'حیاط سرسبز با میزهای چوبی، گلدان‌های زیتون و هوای تازه.',
    image: FLORENCE_ASSETS.seatingOutdoor,
    alt: 'فضای باز و حیاط سرسبز کافه فلورانس با میزهای چوبی و گلدان‌های زیتون',
  },
];

function getDefaultDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  profile,
  reservations,
  onCreateReservation,
  onCancelReservation,
}) => {
  const [date, setDate] = useState<string>(getDefaultDateString);
  const [timeSlot, setTimeSlot] = useState<string>('۱۷:۳۰');
  const [guests, setGuests] = useState<number>(2);
  const [seating, setSeating] = useState<SeatingPreferenceId>('window');
  const [guestName, setGuestName] = useState<string>(profile.fullName);
  const [phone, setPhone] = useState<string>(profile.phone);
  const [note, setNote] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [confirmed, setConfirmed] = useState<TableReservation | null>(null);

  useEffect(() => {
    if (!guestName && profile.fullName) setGuestName(profile.fullName);
    if (!phone && profile.phone) setPhone(profile.phone);
  }, [profile.fullName, profile.phone, guestName, phone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = guestName.trim();
    const cleanPhone = phone.trim();

    if (!date) {
      setErrorMessage('لطفاً تاریخ مورد نظر را انتخاب کنید.');
      return;
    }
    if (!cleanName) {
      setErrorMessage('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    if (cleanPhone.length < 8) {
      setErrorMessage('لطفاً یک شماره تماس معتبر وارد کنید.');
      return;
    }

    setErrorMessage('');
    const seatingObj = SEATING_OPTIONS.find((opt) => opt.id === seating) ?? SEATING_OPTIONS[0];
    const created = onCreateReservation({
      guestName: cleanName,
      phone: cleanPhone,
      date,
      timeSlot,
      guests,
      seating,
      seatingLabel: seatingObj.label,
      note,
    });
    setConfirmed(created);
    setNote('');
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section
      id="reservation-section"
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
              <span
                dir="ltr"
                className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)] sm:text-[15px]"
              >
                Table Reservation
              </span>
            </div>
            <h2 className="font-display-fa text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
              رزرو میز در فلورانس
            </h2>
            <p className="mt-2.5 max-w-xl text-[15px] font-medium text-[var(--text-secondary)] sm:text-base">
              ابتدا فضای دلخواه خود را از بین تصاویر زیر انتخاب کنید و سپس زمان حضورتان را ثبت نمایید.
            </p>
          </div>

          <span
            dir="ltr"
            className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)]"
          >
            SAVE YOUR TABLE
          </span>
        </motion.div>

        {/* Three Cohesive Selectable Seating Space Cards */}
        <div
          role="radiogroup"
          aria-label="انتخاب فضای دلخواه برای رزرو میز"
          className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6"
        >
          {SEATING_OPTIONS.map((opt, idx) => {
            const selected = seating === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setSeating(opt.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`florence-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border-[1.5px] text-right transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] ${
                  selected
                    ? 'border-[var(--window-btn-bg)] ring-2 ring-[var(--window-btn-bg)]/20 -translate-y-1 shadow-[0_14px_34px_rgba(30,92,69,0.16)]'
                    : 'border-[var(--window-border)] hover:-translate-y-1 hover:border-[var(--window-border-strong)]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-alt)]">
                  <img
                    src={opt.image}
                    alt={opt.alt}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E18]/35 via-transparent to-transparent" />

                  {/* Active Selection Check Indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] transition-all duration-200 ${
                      selected
                        ? 'border-white bg-[#1E5C45] text-white shadow-md'
                        : 'border-white/80 bg-[#0D1E18]/35 text-transparent backdrop-blur-[2px]'
                    }`}
                  >
                    <Check className="h-4 w-4" strokeWidth={2.6} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex flex-col items-start gap-0.5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-2">
                      <h3
                        className={`font-display-fa text-base font-bold transition-colors sm:text-lg ${
                          selected
                            ? 'text-[var(--window-btn-bg)]'
                            : 'text-[var(--window-text)] group-hover:text-[var(--window-accent)]'
                        }`}
                      >
                        {opt.label}
                      </h3>
                      <span
                        dir="ltr"
                        className="font-editorial-en shrink-0 text-xs font-medium text-[var(--window-accent)]"
                      >
                        {opt.labelEn}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.85] font-medium text-[var(--window-text-secondary)]">
                      {opt.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Full-Width Unified Reservation Form Window */}
        <div className="florence-card mt-6 rounded-2xl border-[1.5px] border-[var(--window-border)] p-5 sm:mt-8 sm:p-7 lg:p-8">
          {confirmed ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg-alt)] text-[var(--window-accent)]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="font-display-fa text-2xl font-bold text-[var(--window-text)]">
                درخواست رزرو میز شما ثبت شد
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed font-medium text-[var(--window-text-secondary)]">
                مشخصات رزرو در مرورگر و بخش پروفایل شخصی شما ذخیره شد.
              </p>

              <div className="mt-6 w-full max-w-md rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg-alt)]/75 p-4 text-right text-[13px] font-medium">
                <div className="flex items-center justify-between border-b border-[var(--window-border)] pb-2.5">
                  <span className="font-semibold text-[var(--window-text-muted)]">کد پیگیری رزرو</span>
                  <span dir="ltr" className="text-sm font-bold text-[var(--window-accent)]">
                    {confirmed.code}
                  </span>
                </div>
                <dl className="mt-3 space-y-2 text-[var(--window-text)]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--window-text-muted)]">مهمان</dt>
                    <dd className="font-semibold">{confirmed.guestName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--window-text-muted)]">تاریخ و ساعت</dt>
                    <dd className="tabular-nums font-semibold">
                      {toPersianDigits(confirmed.date)} — ساعت {toPersianDigits(confirmed.timeSlot)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--window-text-muted)]">تعداد نفرات</dt>
                    <dd className="tabular-nums font-semibold">
                      {formatPersianNumber(confirmed.guests)} نفر
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--window-text-muted)]">بخش انتخابی</dt>
                    <dd className="font-semibold">{confirmed.seatingLabel}</dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="mt-6 min-h-[44px] cursor-pointer rounded-xl bg-[var(--window-btn-bg)] px-7 py-2.5 text-sm font-semibold text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)]"
              >
                ثبت رزرو جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Top Info Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--window-border)] pb-4 text-[13px] font-medium text-[var(--window-text-secondary)]">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[var(--window-accent)]" />
                    <span>پذیرایی همه‌روزه ۸ تا ۲۳</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[var(--window-accent)]" />
                    <span>میزهای ۱ تا ۱۰ نفره</span>
                  </span>
                </div>
                <span className="font-semibold text-[var(--window-text)]">
                  فضای انتخاب‌شده:{' '}
                  <strong className="font-bold text-[var(--window-btn-bg)]">
                    {SEATING_OPTIONS.find((opt) => opt.id === seating)?.label}
                  </strong>
                </span>
              </div>

              {/* Date, Guest Count & Time Slots */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-3">
                  <label
                    htmlFor="res-date-input"
                    className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[var(--window-text)]"
                  >
                    <CalendarDays className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                    <span>تاریخ مراجعه</span>
                  </label>
                  <input
                    id="res-date-input"
                    type="date"
                    dir="ltr"
                    min={todayIso}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-11 w-full min-w-0 rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3.5 text-right text-sm tabular-nums text-[var(--window-text)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                  />
                </div>

                <div className="min-w-0 lg:col-span-3">
                  <span className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[var(--window-text)]">
                    <Users className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                    <span>تعداد نفرات</span>
                  </span>
                  <div className="flex h-11 items-center justify-between rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-1.5">
                    <button
                      type="button"
                      onClick={() => setGuests((prev) => Math.min(10, prev + 1))}
                      aria-label="افزایش تعداد نفرات"
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--window-accent)] transition-colors hover:bg-[var(--window-bg-alt)]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-bold tabular-nums text-[var(--window-text)]">
                      {formatPersianNumber(guests)} نفر
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((prev) => Math.max(1, prev - 1))}
                      aria-label="کاهش تعداد نفرات"
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--window-text-secondary)] transition-colors hover:bg-[var(--window-bg-alt)]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="min-w-0 sm:col-span-2 lg:col-span-6">
                  <span className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[var(--window-text)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                    <span>ساعت حضور</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {TIME_SLOTS.map((slot) => {
                      const selected = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          aria-pressed={selected}
                          className={`min-h-[44px] min-w-0 cursor-pointer rounded-xl border-[1.5px] px-1.5 py-2 text-[13px] font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] ${
                            selected
                              ? 'border-[var(--window-btn-bg)] bg-[var(--window-btn-bg)] text-[var(--window-btn-text)]'
                              : 'border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] hover:border-[var(--window-border-strong)]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Guest Details & Submit Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-3">
                  <label
                    htmlFor="res-name-input"
                    className="mb-1.5 block text-[13px] font-bold text-[var(--window-text)]"
                  >
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="res-name-input"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="مثلاً: سارا محمدی"
                    className="h-11 w-full min-w-0 rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3.5 text-sm font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                  />
                </div>

                <div className="min-w-0 lg:col-span-3">
                  <label
                    htmlFor="res-phone-input"
                    className="mb-1.5 block text-[13px] font-bold text-[var(--window-text)]"
                  >
                    شماره تماس
                  </label>
                  <input
                    id="res-phone-input"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912..."
                    className="h-11 w-full min-w-0 rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3.5 text-right text-sm font-medium tabular-nums text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                  />
                </div>

                <div className="min-w-0 sm:col-span-2 lg:col-span-3">
                  <label
                    htmlFor="res-note-input"
                    className="mb-1.5 block text-[13px] font-bold text-[var(--window-text)]"
                  >
                    درخواست ویژه (اختیاری)
                  </label>
                  <input
                    id="res-note-input"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="مثلاً: جشن تولد کوچک..."
                    className="h-11 w-full min-w-0 rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3.5 text-sm font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                  />
                </div>

                <div className="flex min-w-0 flex-col justify-end sm:col-span-2 lg:col-span-3">
                  <button
                    type="submit"
                    className="min-h-[44px] w-full cursor-pointer rounded-xl bg-[var(--window-btn-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--window-btn-text)] shadow-md transition-colors hover:bg-[var(--window-btn-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                  >
                    ثبت رزرو میز
                  </button>
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="text-[13px] font-semibold text-red-700">
                  {errorMessage}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Saved Reservations Strip (when user has active reservations) */}
        {reservations.length > 0 && (
          <div className="florence-card mt-5 rounded-2xl border-[1.5px] border-[var(--window-border)] p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--window-border)] pb-2.5">
              <h3 className="font-display-fa text-base font-bold text-[var(--window-text)]">
                رزروهای ثبت‌شده شما
              </h3>
              <span className="text-[13px] font-bold tabular-nums text-[var(--window-accent)]">
                {formatPersianNumber(reservations.length)} رزرو
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {reservations.slice(0, 3).map((res) => (
                <li
                  key={res.id}
                  className="rounded-xl border border-[var(--window-border)] bg-[var(--window-bg-alt)]/75 p-3.5 text-[13px] font-medium"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[var(--window-text)]">
                      {res.guestName} ·{' '}
                      <span dir="ltr" className="text-[var(--window-accent)]">
                        {res.code}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onCancelReservation(res.id)}
                      aria-label={`لغو رزرو ${res.code}`}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--window-text-muted)] transition-colors hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>لغو</span>
                    </button>
                  </div>
                  <p className="mt-1.5 tabular-nums font-medium text-[var(--window-text-secondary)]">
                    {toPersianDigits(res.date)} · ساعت {toPersianDigits(res.timeSlot)} ·{' '}
                    {formatPersianNumber(res.guests)} نفر · {res.seatingLabel}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
