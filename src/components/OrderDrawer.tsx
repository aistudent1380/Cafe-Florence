import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartEntry } from '../hooks/useOrderCart';
import type { OrderHistoryRecord } from '../hooks/useUserProfile';
import { formatPersianNumber, formatPersianPrice, toPersianDigits } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface OrderDrawerProps {
  isOpen: boolean;
  cartItems: CartEntry[];
  totalCount: number;
  totalPrice: number;
  defaultTableNumber?: string;
  defaultNote?: string;
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onOrderConfirmed?: (record: OrderHistoryRecord) => void;
  onExploreMenu: () => void;
}

interface ConfirmedOrderSummary {
  orderCode: string;
  tableNumber: string;
  note: string;
  items: CartEntry[];
  totalPrice: number;
}

function getEntryTitle(entry: CartEntry): string {
  return entry.kind === 'combo' ? entry.combo.titleFa : entry.item.nameFa;
}

function getEntryDetails(entry: CartEntry): string {
  if (entry.kind === 'combo') {
    return entry.combo.items.map((i) => i.nameFa).join(' + ');
  }
  return entry.customizationSummary || entry.item.size;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  cartItems,
  totalCount,
  totalPrice,
  defaultTableNumber = '',
  defaultNote = '',
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderConfirmed,
  onExploreMenu,
}) => {
  const [tableNumber, setTableNumber] = useState(defaultTableNumber);
  const [orderNote, setOrderNote] = useState(defaultNote);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSummary | null>(null);

  useEffect(() => {
    if (isOpen && !confirmedOrder) {
      setTableNumber((prev) => prev || defaultTableNumber);
      setOrderNote((prev) => prev || defaultNote);
    }
  }, [isOpen, defaultTableNumber, defaultNote, confirmedOrder]);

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

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const codeNum = Math.floor(1000 + Math.random() * 9000);
    const orderCode = `FL-${toPersianDigits(codeNum)}`;
    const cleanTable = tableNumber.trim();
    const cleanNote = orderNote.trim();
    const snapshot = cartItems.map((c) => ({ ...c }));

    setConfirmedOrder({
      orderCode,
      tableNumber: cleanTable,
      note: cleanNote,
      items: snapshot,
      totalPrice,
    });

    if (onOrderConfirmed) {
      const now = new Date();
      const formattedTime = toPersianDigits(
        now.toLocaleString('fa-IR', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
      onOrderConfirmed({
        orderCode,
        createdAt: formattedTime,
        tableNumber: cleanTable,
        note: cleanNote,
        items: snapshot.map((entry) => ({
          id: entry.cartKey,
          nameFa: getEntryTitle(entry),
          quantity: entry.quantity,
          price: entry.unitPrice,
          details: entry.kind === 'combo' ? getEntryDetails(entry) : entry.customizationSummary || undefined,
        })),
        totalPrice,
      });
    }

    onClearCart();
    setTableNumber('');
    setOrderNote('');
  };

  const handleCloseDrawer = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ثبت سفارش کافه فلورانس"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleCloseDrawer}
            className="absolute inset-0 bg-[#0D1714]/78 backdrop-blur-sm"
          />

          {/* RTL Left-anchored Crisp White Window Drawer */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-r-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] shadow-[0_24px_80px_rgba(4,10,8,0.45)]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[var(--window-border)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[var(--window-accent)]" />
                <div>
                  <h2 className="font-display-fa text-lg font-bold text-[var(--window-text)]">
                    ثبت سفارش
                  </h2>
                  <p className="text-[13px] font-medium text-[var(--window-text-muted)]">
                    {confirmedOrder
                      ? 'سفارش شما ثبت شد'
                      : `${formatPersianNumber(totalCount)} مورد انتخاب‌شده`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="بستن پنجره ثبت سفارش"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text-secondary)] transition-colors hover:border-[var(--window-border-strong)] hover:text-[var(--window-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {confirmedOrder ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg-alt)] text-[var(--window-accent)]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display-fa text-xl font-bold text-[var(--window-text)]">
                    سفارش شما ثبت شد
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed font-medium text-[var(--window-text-secondary)]">
                    همکاران ما در کافه فلورانس آماده‌سازی سفارش شما را آغاز می‌کنند.
                  </p>

                  <div className="florence-card mt-6 w-full rounded-xl border-[1.5px] p-4 text-right text-[13px] font-medium">
                    <div className="flex items-center justify-between border-b border-[var(--window-border)] pb-2.5">
                      <span className="text-[var(--window-text-muted)]">کد سفارش</span>
                      <span dir="ltr" className="font-bold text-[var(--window-accent)]">
                        {confirmedOrder.orderCode}
                      </span>
                    </div>
                    {confirmedOrder.tableNumber && (
                      <div className="flex items-center justify-between border-b border-[var(--window-border)] py-2.5">
                        <span className="text-[var(--window-text-muted)]">شماره میز</span>
                        <span className="font-semibold text-[var(--window-text)]">
                          {toPersianDigits(confirmedOrder.tableNumber)}
                        </span>
                      </div>
                    )}
                    <ul className="space-y-2.5 border-b border-[var(--window-border)] py-3">
                      {confirmedOrder.items.map((entry) => {
                        const title = getEntryTitle(entry);
                        const detail =
                          entry.kind === 'combo'
                            ? getEntryDetails(entry)
                            : entry.customizationSummary;
                        return (
                          <li key={entry.cartKey} className="space-y-0.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-[var(--window-text)]">
                                {title} × {formatPersianNumber(entry.quantity)}
                              </span>
                              <span className="shrink-0 font-semibold tabular-nums text-[var(--window-text-secondary)]">
                                {formatPersianPrice(entry.unitPrice * entry.quantity)}
                              </span>
                            </div>
                            {detail && (
                              <p className="text-xs font-medium text-[var(--window-text-muted)]">
                                {detail}
                              </p>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    {confirmedOrder.note && (
                      <p className="border-b border-[var(--window-border)] py-2.5 text-[var(--window-text-secondary)]">
                        یادداشت: {confirmedOrder.note}
                      </p>
                    )}
                    <div className="flex items-center justify-between pt-3 text-sm font-bold text-[var(--window-text)]">
                      <span>جمع کل</span>
                      <span className="tabular-nums text-[var(--window-accent)]">
                        {formatPersianPrice(confirmedOrder.totalPrice)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-6 min-h-[44px] w-full cursor-pointer rounded-xl bg-[var(--window-btn-bg)] py-2.5 text-sm font-semibold text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)]"
                  >
                    بازگشت به منوی فلورانس
                  </button>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="mb-4 h-11 w-11 text-[var(--window-accent)]" />
                  <p className="font-display-fa text-lg font-medium text-[var(--window-text)]">
                    لیست سفارش شما خالی است
                  </p>
                  <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed font-medium text-[var(--window-text-secondary)]">
                    نوشیدنی، چیزکیک یا یکی از بسته‌های پیشنهادی فلورانس را برای ثبت سفارش انتخاب کنید.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseDrawer();
                      onExploreMenu();
                    }}
                    className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg)] px-5 py-2 text-[13px] font-semibold text-[var(--window-text)] transition-colors hover:border-[var(--window-btn-bg)] hover:bg-[var(--window-btn-bg)] hover:text-[var(--window-btn-text)]"
                  >
                    مشاهده منوی کافه
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[var(--window-text-muted)]">اقلام انتخاب‌شده</span>
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="cursor-pointer text-[13px] font-semibold text-[var(--window-accent)] hover:text-[var(--window-text)]"
                    >
                      پاک کردن سفارش
                    </button>
                  </div>

                  <ul className="space-y-3">
                    {cartItems.map((entry) => {
                      const title = getEntryTitle(entry);
                      const details = getEntryDetails(entry);

                      return (
                        <li
                          key={entry.cartKey}
                          className="florence-card flex gap-3 rounded-xl border-[1.5px] p-3"
                        >
                          {entry.kind === 'combo' ? (
                            <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--window-bg-alt)]">
                              <img
                                src={entry.combo.image}
                                alt={entry.combo.titleFa}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg">
                              <ProductVisual item={entry.item} aspectClass="h-full w-full" />
                            </div>
                          )}

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="truncate font-display-fa text-[15px] font-bold text-[var(--window-text)]">
                                  {title}
                                </h3>
                                <p className="mt-0.5 text-xs leading-relaxed font-medium text-[var(--window-text-muted)]">
                                  {entry.kind === 'combo' ? `بسته ترکیبی · ${details}` : details}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(entry.cartKey)}
                                aria-label={`حذف ${title}`}
                                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--window-text-muted)] transition-colors hover:bg-[var(--window-bg-alt)] hover:text-[var(--window-text)]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-2">
                              <div className="flex flex-col">
                                <span className="text-[13px] font-bold tabular-nums text-[var(--window-accent)]">
                                  {formatPersianPrice(entry.unitPrice * entry.quantity)}
                                </span>
                                {entry.kind === 'combo' && (
                                  <span className="text-xs font-medium tabular-nums text-[var(--window-text-muted)] line-through">
                                    {formatPersianPrice(entry.combo.originalPrice * entry.quantity)}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-1 rounded-lg border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg-alt)] p-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(entry.cartKey, 1)}
                                  aria-label={`افزایش تعداد ${title}`}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--window-accent)] hover:bg-[var(--window-bg)] hover:text-[var(--window-text)]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-[22px] text-center text-[13px] font-bold tabular-nums text-[var(--window-text)]">
                                  {formatPersianNumber(entry.quantity)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(entry.cartKey, -1)}
                                  aria-label={`کاهش تعداد ${title}`}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--window-text-secondary)] hover:bg-[var(--window-bg)] hover:text-[var(--window-text)]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Optional Table & Order Note */}
                  <form
                    id="florence-order-form"
                    onSubmit={handleConfirmOrder}
                    className="mt-2 space-y-3 border-t border-[var(--window-border)] pt-4"
                  >
                    <div>
                      <label
                        htmlFor="florence-table-input"
                        className="mb-1.5 block text-[13px] font-semibold text-[var(--window-text-secondary)]"
                      >
                        شماره میز (اختیاری)
                      </label>
                      <input
                        id="florence-table-input"
                        type="text"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        placeholder="مثلاً: میز ۴"
                        className="h-10 w-full rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3 text-[13px] font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="florence-note-input"
                        className="mb-1.5 block text-[13px] font-semibold text-[var(--window-text-secondary)]"
                      >
                        توضیحات سفارش (اختیاری)
                      </label>
                      <textarea
                        id="florence-note-input"
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="مثلاً: کم‌یخ، بدون شکر یا سرو هم‌زمان با چیزکیک..."
                        className="w-full rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] px-3 py-2 text-[13px] font-medium text-[var(--window-text)] placeholder-[var(--window-text-muted)] focus:border-[var(--window-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                      />
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Total & Submit CTA */}
            {!confirmedOrder && cartItems.length > 0 && (
              <div className="border-t border-[var(--window-border)] bg-[var(--window-bg-alt)] px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[var(--window-text-secondary)]">جمع کل سفارش</span>
                  <span className="text-lg font-bold tabular-nums text-[var(--window-text)]">
                    {formatPersianPrice(totalPrice)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="florence-order-form"
                  className="min-h-[46px] w-full cursor-pointer rounded-xl bg-[var(--window-btn-bg)] py-3 text-sm font-semibold text-[var(--window-btn-text)] shadow-md transition-colors hover:bg-[var(--window-btn-hover)]"
                >
                  ثبت سفارش
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
