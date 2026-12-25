import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Check, Clock, ShoppingBag, Trash2, User, Users, X } from 'lucide-react';
import type { TableReservation } from '../hooks/useReservations';
import type { OrderHistoryRecord, UserProfile } from '../hooks/useUserProfile';
import { formatPersianNumber, formatPersianPrice, toPersianDigits } from '../utils/persian';

interface ProfileDrawerProps {
  isOpen: boolean;
  profile: UserProfile;
  orderHistory: OrderHistoryRecord[];
  reservations: TableReservation[];
  onClose: () => void;
  onSaveProfile: (next: UserProfile) => void;
  onClearHistory: () => void;
  onCancelReservation: (id: string) => void;
  onGoToReservation: () => void;
  onExploreMenu: () => void;
}

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({
  isOpen,
  profile,
  orderHistory,
  reservations,
  onClose,
  onSaveProfile,
  onClearHistory,
  onCancelReservation,
  onGoToReservation,
  onExploreMenu,
}) => {
  const [formState, setFormState] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormState(profile);
      setSavedNotice(false);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      fullName: formState.fullName.trim(),
      phone: formState.phone.trim(),
      favoriteTable: formState.favoriteTable.trim(),
      notes: formState.notes.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="پروفایل شخصی کافه فلورانس"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0D1714]/78 backdrop-blur-sm"
          />

          {/* Crisp White Window Drawer (RTL Left-anchored) */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-r-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] shadow-[0_24px_80px_rgba(4,10,8,0.45)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--window-border)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--window-bg-alt)] text-[var(--window-accent)]">
                  <User className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display-fa text-lg font-bold text-[var(--window-text)]">
                    پروفایل شخصی
                  </h2>
                  <p className="text-[13px] font-medium text-[var(--window-text-muted)]">
                    {profile.fullName
                      ? `خوش آمدید، ${profile.fullName}`
                      : 'اطلاعات، رزرو میز و تاریخچه سفارش‌ها'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن پروفایل شخصی"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text-secondary)] transition-colors hover:border-[var(--window-border-strong)] hover:text-[var(--window-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              {/* Personal Details Form */}
              <section aria-labelledby="profile-info-heading">
                <h3
                  id="profile-info-heading"
                  className="mb-3 font-display-fa text-base font-bold text-[var(--window-text)]"
                >
                  مشخصات شما
                </h3>
                <form
                  onSubmit={handleSubmit}
                  className="space-y-3 rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg-alt)]/65 p-4"
                >
                  <div>
                    <label
                      htmlFor="profile-name-input"
                      className="mb-1 block text-[13px] font-semibold text-[var(--window-text-secondary)]"
                    >
                      نام و نام خانوادگی
                    </label>
                    <input
                      id="profile-name-input"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => setFormState((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="نام خود را وارد کنید"
                      className="h-10 w-full rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3 text-[13px] font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-phone-input"
                      className="mb-1 block text-[13px] font-semibold text-[var(--window-text-secondary)]"
                    >
                      شماره تماس
                    </label>
                    <input
                      id="profile-phone-input"
                      type="tel"
                      dir="ltr"
                      value={formState.phone}
                      onChange={(e) => setFormState((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="0912..."
                      className="h-10 w-full rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3 text-right text-[13px] font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-table-input"
                      className="mb-1 block text-[13px] font-semibold text-[var(--window-text-secondary)]"
                    >
                      میز یا ترجیح دلخواه
                    </label>
                    <input
                      id="profile-table-input"
                      type="text"
                      value={formState.favoriteTable}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, favoriteTable: e.target.value }))
                      }
                      placeholder="مثلاً: میز ۴، کنار پنجره"
                      className="h-10 w-full rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3 text-[13px] font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="profile-notes-input"
                      className="mb-1 block text-[13px] font-semibold text-[var(--window-text-secondary)]"
                    >
                      یادداشت همیشگی سفارش
                    </label>
                    <textarea
                      id="profile-notes-input"
                      rows={2}
                      value={formState.notes}
                      onChange={(e) => setFormState((prev) => ({ ...prev, notes: e.target.value }))}
                      placeholder="مثلاً: شیر جو دوسر، بدون شکر..."
                      className="w-full rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3 py-2 text-[13px] font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--window-btn-bg)] px-4 py-2 text-[13px] font-semibold text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)]"
                    >
                      {savedNotice ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>ذخیره شد</span>
                        </>
                      ) : (
                        <span>ذخیره اطلاعات</span>
                      )}
                    </button>
                  </div>
                </form>
              </section>

              {/* Table Reservations */}
              <section
                aria-labelledby="profile-reservations-heading"
                className="border-t border-[var(--window-border)] pt-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3
                    id="profile-reservations-heading"
                    className="font-display-fa text-base font-bold text-[var(--window-text)]"
                  >
                    رزروهای میز شما
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToReservation();
                    }}
                    className="cursor-pointer text-[13px] font-semibold text-[var(--window-accent)] hover:text-[var(--window-text)]"
                  >
                    رزرو جدید
                  </button>
                </div>

                {reservations.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[var(--window-border-strong)] bg-[var(--window-bg-alt)]/50 px-4 py-6 text-center">
                    <CalendarDays className="mx-auto mb-2 h-7 w-7 text-[var(--window-accent)] opacity-80" />
                    <p className="text-[13px] font-semibold text-[var(--window-text)]">
                      رزرو فعالی ثبت نشده است
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {reservations.map((res) => (
                      <li
                        key={res.id}
                        className="rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg-alt)]/55 p-3.5 text-[13px] font-medium"
                      >
                        <div className="flex items-center justify-between border-b border-[var(--window-border)] pb-2">
                          <span dir="ltr" className="font-bold text-[var(--window-accent)]">
                            {res.code}
                          </span>
                          <button
                            type="button"
                            onClick={() => onCancelReservation(res.id)}
                            className="cursor-pointer text-xs font-semibold text-[var(--window-text-muted)] transition-colors hover:text-red-700"
                          >
                            لغو رزرو
                          </button>
                        </div>
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--window-text)]">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <CalendarDays className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                            <span>{toPersianDigits(res.date)}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                            <span>ساعت {toPersianDigits(res.timeSlot)}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Users className="h-3.5 w-3.5 text-[var(--window-accent)]" />
                            <span>{formatPersianNumber(res.guests)} نفر</span>
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs font-medium text-[var(--window-text-secondary)]">
                          {res.seatingLabel}
                          {res.note ? ` · ${res.note}` : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Recent Orders History */}
              <section
                aria-labelledby="profile-orders-heading"
                className="border-t border-[var(--window-border)] pt-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3
                    id="profile-orders-heading"
                    className="font-display-fa text-base font-bold text-[var(--window-text)]"
                  >
                    سفارش‌های اخیر
                  </h3>
                  {orderHistory.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearHistory}
                      className="inline-flex cursor-pointer items-center gap-1 text-[13px] font-semibold text-[var(--window-text-muted)] transition-colors hover:text-[var(--window-text)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>پاک کردن تاریخچه</span>
                    </button>
                  )}
                </div>

                {orderHistory.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[var(--window-border-strong)] bg-[var(--window-bg-alt)]/50 px-4 py-8 text-center">
                    <ShoppingBag className="mx-auto mb-2.5 h-8 w-8 text-[var(--window-accent)] opacity-80" />
                    <p className="text-sm font-semibold text-[var(--window-text)]">
                      هنوز سفارشی ثبت نکرده‌اید
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-[var(--window-text-muted)]">
                      پس از ثبت سفارش، جزئیات آن در این بخش نمایش داده می‌شود.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onExploreMenu();
                      }}
                      className="mt-4 inline-flex min-h-[38px] cursor-pointer items-center rounded-lg border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg)] px-4 py-1.5 text-[13px] font-semibold text-[var(--window-accent)] transition-colors hover:bg-[var(--window-btn-bg)] hover:text-[var(--window-btn-text)]"
                    >
                      مشاهده منوی کافه
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {orderHistory.map((order) => (
                      <li
                        key={order.orderCode}
                        className="rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg-alt)]/55 p-3.5 text-[13px] font-medium"
                      >
                        <div className="flex items-center justify-between border-b border-[var(--window-border)] pb-2">
                          <span dir="ltr" className="font-bold text-[var(--window-accent)]">
                            {order.orderCode}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--window-text-muted)]">
                            <Clock className="h-3 w-3" />
                            <span>{order.createdAt}</span>
                          </span>
                        </div>

                        <ul className="space-y-1.5 py-2.5 text-[var(--window-text-secondary)]">
                          {order.items.map((entry) => (
                            <li key={`${order.orderCode}-${entry.id}`} className="space-y-0.5">
                              <div className="flex justify-between gap-2">
                                <span className="font-semibold text-[var(--window-text)]">
                                  {entry.nameFa} × {formatPersianNumber(entry.quantity)}
                                </span>
                                <span className="shrink-0 font-semibold tabular-nums">
                                  {formatPersianPrice(entry.price * entry.quantity)}
                                </span>
                              </div>
                              {entry.details && (
                                <p className="text-xs font-medium text-[var(--window-text-muted)]">
                                  {entry.details}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>

                        <div className="flex items-center justify-between border-t border-[var(--window-border)] pt-2">
                          <span className="font-semibold text-[var(--window-text-muted)]">
                            {order.tableNumber ? `میز ${toPersianDigits(order.tableNumber)}` : 'جمع کل'}
                          </span>
                          <span className="font-bold tabular-nums text-[var(--window-accent)]">
                            {formatPersianPrice(order.totalPrice)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
