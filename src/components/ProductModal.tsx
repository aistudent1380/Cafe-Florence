import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Thermometer,
  Weight,
  X,
} from 'lucide-react';
import {
  buildItemCartKey,
  calculateCustomizationExtra,
  CUP_SIZE_OPTIONS,
  EXTRA_SHOT_PRICE,
  getCustomizationCapabilities,
  getDefaultCustomization,
  MILK_TYPE_OPTIONS,
  SWEETNESS_OPTIONS,
  type DrinkCustomization,
  type MilkTypeId,
} from '../data/customizations';
import type { MenuItem } from '../data/menuItems';
import { formatPersianNumber, formatPersianPrice } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  item: MenuItem | null;
  getCartKeyQuantity: (cartKey: string) => number;
  onAddToCart: (item: MenuItem, amount?: number, customization?: DrinkCustomization) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onOpenCart: () => void;
  onClose: () => void;
}

const COMPACT_MILK_LABELS: Record<MilkTypeId, string> = {
  regular: 'معمولی',
  oat: 'جو دوسر',
  almond: 'بادام',
};

export const ProductModal: React.FC<ProductModalProps> = ({
  item,
  getCartKeyQuantity,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
  onClose,
}) => {
  const [customization, setCustomization] = useState<DrinkCustomization>({
    size: 'medium',
    sweetness: 'normal',
    extraShot: false,
  });

  useEffect(() => {
    if (!item) return;
    setCustomization(getDefaultCustomization(item));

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
  }, [item, onClose]);

  const caps = useMemo(
    () => (item ? getCustomizationCapabilities(item) : null),
    [item]
  );

  const extraPrice = useMemo(
    () => (caps?.canCustomize ? calculateCustomizationExtra(customization) : 0),
    [caps, customization]
  );

  const finalPrice = item ? item.price + extraPrice : 0;

  const activeCartKey = useMemo(() => {
    if (!item) return '';
    return caps?.canCustomize ? buildItemCartKey(item.id, customization) : item.id;
  }, [item, caps, customization]);

  const activeVariantQuantity = activeCartKey ? getCartKeyQuantity(activeCartKey) : 0;

  const renderMetaLine = () => {
    if (!item) return null;
    return (
      <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--window-text-muted)]">
        <span>{item.subCategoryLabel}</span>
        {(item.badgeText || item.isPopular || item.isNew) && (
          <>
            <span aria-hidden="true">·</span>
            <span className="border-b-2 border-[var(--window-warm)] font-bold text-[var(--window-text)]">
              {item.badgeText || (item.isNew ? 'جدید' : 'محبوب')}
            </span>
          </>
        )}
      </div>
    );
  };

  const renderSpecs = () => {
    if (!item) return null;
    return (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-[var(--window-border)] bg-[var(--window-bg)] px-3 py-2.5 text-xs font-semibold text-[var(--window-text-secondary)]">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Weight className="h-3.5 w-3.5 shrink-0 text-[var(--window-accent)]" />
          <span>{item.size}</span>
        </span>
        <span aria-hidden="true" className="h-3.5 w-px bg-[var(--window-border)]" />
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Thermometer className="h-3.5 w-3.5 shrink-0 text-[var(--window-accent)]" />
          <span>سرو {item.temperature === 'hot' ? 'گرم' : 'سرد'}</span>
        </span>
        <span aria-hidden="true" className="h-3.5 w-px bg-[var(--window-border)]" />
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <CheckCircle2
            className={`h-3.5 w-3.5 shrink-0 ${
              item.isAvailable ? 'text-[var(--window-accent)]' : 'text-[var(--window-text-muted)]'
            }`}
          />
          <span
            className={
              item.isAvailable ? 'text-[var(--window-text)]' : 'text-[var(--window-text-muted)]'
            }
          >
            {item.isAvailable ? 'موجود' : 'ناموجود'}
          </span>
        </span>
      </div>
    );
  };

  const renderIngredientsAndMood = () => {
    if (!item) return null;
    return (
      <div className="space-y-2.5">
        <div>
          <h3 className="mb-1.5 text-xs font-bold text-[var(--window-accent)]">ترکیبات اصلی</h3>
          <p className="text-[12.5px] leading-[1.85] font-medium text-[var(--window-text-secondary)]">
            {item.ingredients.join(' · ')}
          </p>
        </div>

        <div className="flex items-start gap-2 rounded-lg border border-[var(--window-border)] bg-[var(--window-bg)] px-3 py-2 text-xs font-medium text-[var(--window-text-secondary)]">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--window-accent)]" />
          <span>{item.moodNote}</span>
        </div>
      </div>
    );
  };

  const renderOrderFooter = () => {
    if (!item || !caps) return null;
    return (
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline justify-between gap-2 sm:flex-col sm:items-start sm:justify-center sm:gap-0">
          <span className="text-[11.5px] font-semibold text-[var(--window-text-muted)]">
            {extraPrice > 0 ? 'قیمت نهایی' : 'قیمت'}
          </span>
          <span className="text-lg font-bold whitespace-nowrap tabular-nums text-[var(--window-text)]">
            {formatPersianPrice(finalPrice)}
          </span>
        </div>

        {activeVariantQuantity > 0 ? (
          <div className="flex items-center gap-2">
            <div className="flex h-10 shrink-0 items-center gap-1 rounded-lg border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg)] px-1">
              <button
                type="button"
                onClick={() => onUpdateQuantity(activeCartKey, 1)}
                aria-label="افزایش تعداد"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--window-accent)] transition-colors hover:bg-[var(--window-bg-alt)]"
              >
                <Plus className="h-4 w-4" />
              </button>
              <span className="min-w-[24px] text-center text-sm font-bold tabular-nums text-[var(--window-text)]">
                {formatPersianNumber(activeVariantQuantity)}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(activeCartKey, -1)}
                aria-label="کاهش تعداد"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--window-text-secondary)] transition-colors hover:bg-[var(--window-bg-alt)]"
              >
                <Minus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--window-btn-bg)] px-4 text-xs font-semibold whitespace-nowrap text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span>مشاهده و ثبت سفارش</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={!item.isAvailable}
            onClick={() =>
              onAddToCart(item, 1, caps.canCustomize ? customization : undefined)
            }
            className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--window-btn-bg)] px-5 text-xs font-semibold whitespace-nowrap text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span>افزودن به ثبت سفارش</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {item && caps && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`جزئیات ${item.nameFa}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
        >
          {/* Dark Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0D1714]/78 backdrop-blur-md"
          />

          {/* Compact, Balanced, Uncropped Detail Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-[460px] flex-col overflow-hidden rounded-2xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] shadow-[0_28px_80px_rgba(4,10,8,0.44)] md:max-w-[820px] lg:max-w-[860px]"
          >
            {/* Mobile Fixed Header (<md) */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--window-border)] px-4 py-3 md:hidden">
              <div className="min-w-0">
                {renderMetaLine()}
                <h2 className="font-display-fa truncate text-xl font-bold text-[var(--window-text)]">
                  {item.nameFa}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن پنجره جزئیات"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] transition-colors hover:border-[var(--window-btn-bg)] hover:bg-[var(--window-btn-bg)] hover:text-[var(--window-btn-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: Stacked Scrollable on Mobile, Crisp 2-Column on md+ */}
            <div className="flex-1 overflow-y-auto overscroll-contain md:grid md:min-h-0 md:grid-cols-[315px_1fr] md:overflow-hidden lg:grid-cols-[345px_1fr]">
              {/* Right Column (RTL Start): Uncropped 4:3 Photo + Specs + Ingredients */}
              <div className="flex flex-col gap-3.5 px-4 pt-4 md:border-l md:border-[var(--window-border)] md:bg-[var(--window-bg-alt)]/55 md:p-5 md:overflow-y-auto">
                <ProductVisual
                  item={item}
                  aspectClass="aspect-[4/3]"
                  className="w-full shrink-0 rounded-xl border border-[var(--window-border)]"
                  priority
                />

                {/* Desktop Specs & Ingredients neatly tucked under photo */}
                <div className="hidden space-y-3.5 md:block">
                  {renderSpecs()}
                  {renderIngredientsAndMood()}
                </div>
              </div>

              {/* Left Column (RTL End): Summary + Compact Customization + Pinned Footer */}
              <div className="flex min-w-0 flex-col md:min-h-0">
                {/* Desktop Fixed Header (md+) */}
                <div className="hidden shrink-0 items-start justify-between gap-4 border-b border-[var(--window-border)] px-6 pt-5 pb-3.5 md:flex">
                  <div className="min-w-0">
                    {renderMetaLine()}
                    <h2
                      id="product-modal-title"
                      className="font-display-fa text-2xl font-bold text-[var(--window-text)]"
                    >
                      {item.nameFa}
                    </h2>
                    <p
                      dir="ltr"
                      className="font-editorial-en mt-0.5 text-right text-sm font-semibold text-[var(--window-accent)]"
                    >
                      {item.nameEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="بستن پنجره جزئیات"
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] transition-colors hover:border-[var(--window-btn-bg)] hover:bg-[var(--window-btn-bg)] hover:text-[var(--window-btn-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Scrollable Details & Customization */}
                <div className="space-y-4 p-4 md:flex-1 md:overflow-y-auto md:overscroll-contain md:px-6 md:py-4">
                  {/* Mobile English name + Description */}
                  <div>
                    <p
                      dir="ltr"
                      className="font-editorial-en mb-1 text-right text-sm font-semibold text-[var(--window-accent)] md:hidden"
                    >
                      {item.nameEn}
                    </p>
                    <p className="text-[13.5px] leading-[1.85] font-medium text-[var(--window-text-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  {/* Mobile Specs Row */}
                  <div className="md:hidden">{renderSpecs()}</div>

                  {/* Compact Drink Customization Panel */}
                  {caps.canCustomize ? (
                    <div className="space-y-3 rounded-xl border border-[var(--window-border)] bg-[var(--window-bg-alt)]/70 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display-fa text-[13.5px] font-bold text-[var(--window-text)]">
                          سفارشی‌سازی
                        </h3>
                        {extraPrice > 0 && (
                          <span className="text-xs font-bold tabular-nums text-[var(--window-accent)]">
                            +{formatPersianPrice(extraPrice)}
                          </span>
                        )}
                      </div>

                      {/* Cup Size */}
                      {caps.hasSize && (
                        <div>
                          <span className="mb-1.5 block text-xs font-semibold text-[var(--window-text-secondary)]">
                            سایز لیوان
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            {CUP_SIZE_OPTIONS.map((opt) => {
                              const selected = customization.size === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setCustomization((prev) => ({ ...prev, size: opt.id }))
                                  }
                                  aria-pressed={selected}
                                  className={`flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border-[1.5px] px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] ${
                                    selected
                                      ? 'border-[var(--window-btn-bg)] bg-[var(--window-btn-bg)] text-[var(--window-btn-text)]'
                                      : 'border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] hover:border-[var(--window-border-strong)]'
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {opt.priceDelta > 0 && (
                                    <span
                                      className={`tabular-nums text-[11px] ${
                                        selected ? 'text-white/90' : 'text-[var(--window-text-muted)]'
                                      }`}
                                    >
                                      (+{formatPersianNumber(opt.priceDelta)})
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Milk Type */}
                      {caps.hasMilk && (
                        <div>
                          <span className="mb-1.5 block text-xs font-semibold text-[var(--window-text-secondary)]">
                            نوع شیر
                          </span>
                          <div className="grid grid-cols-3 gap-2">
                            {MILK_TYPE_OPTIONS.map((opt) => {
                              const selected = (customization.milk ?? 'regular') === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setCustomization((prev) => ({ ...prev, milk: opt.id }))
                                  }
                                  aria-pressed={selected}
                                  className={`flex min-h-[42px] cursor-pointer flex-col items-center justify-center rounded-lg border-[1.5px] px-2 py-1.5 text-center text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] ${
                                    selected
                                      ? 'border-[var(--window-btn-bg)] bg-[var(--window-btn-bg)] text-[var(--window-btn-text)]'
                                      : 'border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] hover:border-[var(--window-border-strong)]'
                                  }`}
                                >
                                  <span className="whitespace-nowrap">{COMPACT_MILK_LABELS[opt.id]}</span>
                                  {opt.priceDelta > 0 && (
                                    <span
                                      className={`mt-0.5 tabular-nums text-[10.5px] font-semibold whitespace-nowrap ${
                                        selected ? 'text-white/90' : 'text-[var(--window-text-muted)]'
                                      }`}
                                    >
                                      +{formatPersianNumber(opt.priceDelta)} ت
                                      <span className="hidden sm:inline">ومان</span>
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Sweetness */}
                      {caps.hasSweetness && (
                        <div>
                          <span className="mb-1.5 block text-xs font-semibold text-[var(--window-text-secondary)]">
                            میزان شیرینی
                          </span>
                          <div className="grid grid-cols-3 gap-2">
                            {SWEETNESS_OPTIONS.map((opt) => {
                              const selected = customization.sweetness === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setCustomization((prev) => ({ ...prev, sweetness: opt.id }))
                                  }
                                  aria-pressed={selected}
                                  className={`flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg border-[1.5px] px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] ${
                                    selected
                                      ? 'border-[var(--window-btn-bg)] bg-[var(--window-btn-bg)] text-[var(--window-btn-text)]'
                                      : 'border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] hover:border-[var(--window-border-strong)]'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Extra Espresso Shot */}
                      {caps.hasExtraShot && (
                        <button
                          type="button"
                          onClick={() =>
                            setCustomization((prev) => ({
                              ...prev,
                              extraShot: !prev.extraShot,
                            }))
                          }
                          aria-pressed={customization.extraShot}
                          className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] ${
                            customization.extraShot
                              ? 'border-[var(--window-btn-bg)] bg-[var(--window-btn-bg)] text-[var(--window-btn-text)]'
                              : 'border-[var(--window-border)] bg-[var(--window-bg)] text-[var(--window-text)] hover:border-[var(--window-border-strong)]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                customization.extraShot
                                  ? 'border-white/70 bg-white/20 text-white'
                                  : 'border-[var(--window-border-strong)] bg-[var(--window-bg-alt)]'
                              }`}
                            >
                              {customization.extraShot && <Check className="h-3 w-3" strokeWidth={2.5} />}
                            </span>
                            <span>شات اضافه اسپرسو</span>
                          </span>
                          <span
                            className={`tabular-nums text-[11.5px] whitespace-nowrap ${
                              customization.extraShot ? 'text-white/95' : 'text-[var(--window-accent)]'
                            }`}
                          >
                            +{formatPersianPrice(EXTRA_SHOT_PRICE)}
                          </span>
                        </button>
                      )}
                    </div>
                  ) : (
                    item.tastingNotes && (
                      <div className="rounded-xl border border-[var(--window-border)] bg-[var(--window-bg-alt)]/70 p-3.5">
                        <h3 className="mb-1 text-xs font-bold text-[var(--window-accent)]">
                          طعم و بافت
                        </h3>
                        <p className="text-[13px] leading-[1.85] font-medium text-[var(--window-text-secondary)]">
                          {item.tastingNotes}
                        </p>
                      </div>
                    )
                  )}

                  {/* Mobile Ingredients & Mood Note */}
                  <div className="border-t border-[var(--window-border)] pt-3.5 md:hidden">
                    {renderIngredientsAndMood()}
                  </div>
                </div>

                {/* Desktop Pinned Action Bar (md+) */}
                <div className="hidden shrink-0 border-t border-[var(--window-border)] bg-[var(--window-bg-alt)]/55 px-6 py-3.5 md:block">
                  {renderOrderFooter()}
                </div>
              </div>
            </div>

            {/* Mobile Pinned Action Bar (<md) */}
            <div className="shrink-0 border-t border-[var(--window-border)] bg-[var(--window-bg-alt)]/70 px-4 py-3 md:hidden">
              {renderOrderFooter()}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
