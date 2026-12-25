import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { CURATED_COMBOS, type ResolvedCombo } from '../data/combos';
import { formatPersianNumber, formatPersianPrice } from '../utils/persian';

interface CombosSectionProps {
  getComboQuantity: (comboId: string) => number;
  onAddCombo: (combo: ResolvedCombo) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
}

export const CombosSection: React.FC<CombosSectionProps> = ({
  getComboQuantity,
  onAddCombo,
  onUpdateQuantity,
}) => {
  return (
    <section
      id="combos-section"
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
                Curated Pairings
              </span>
            </div>
            <h2 className="font-display-fa text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
              ترکیب‌های پیشنهادی فلورانس
            </h2>
            <p className="mt-2.5 max-w-xl text-[15px] font-medium text-[var(--text-secondary)] sm:text-base">
              هم‌نشینی سنجیده نوشیدنی‌های تازه و چیزکیک‌های دست‌ساز با قیمت ویژه بسته.
            </p>
          </div>

          <span
            dir="ltr"
            className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)]"
          >
            SIGNATURE DUOS
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CURATED_COMBOS.map((combo, idx) => {
            const quantity = getComboQuantity(combo.id);
            const cartKey = `combo::${combo.id}`;

            return (
              <motion.article
                key={combo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="florence-card group flex flex-col overflow-hidden rounded-xl border-[1.5px] border-[var(--window-border)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--window-accent)]"
              >
                {/* Single Unified Pairing Photograph */}
                <div className="relative aspect-[3/2] overflow-hidden bg-[var(--bg-surface-alt)]">
                  <img
                    src={combo.image}
                    alt={`${combo.items[0].nameFa} و ${combo.items[1].nameFa} — ${combo.titleFa}`}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1714]/22 via-transparent to-transparent" />
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[12.5px] font-semibold text-[var(--window-text-muted)]">
                      <span>{combo.occasion}</span>
                      {combo.savingsAmount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="border-b-2 border-[var(--window-warm)] font-bold tabular-nums text-[var(--window-text)]">
                            صرفه‌جویی {formatPersianPrice(combo.savingsAmount)}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display-fa text-xl font-bold text-[var(--window-text)] transition-colors group-hover:text-[var(--window-accent)]">
                      {combo.titleFa}
                    </h3>
                    <p
                      dir="ltr"
                      className="font-editorial-en mt-0.5 text-right text-sm font-semibold text-[var(--window-accent)]"
                    >
                      {combo.titleEn}
                    </p>

                    <p className="mt-2.5 text-[13px] leading-[1.9] font-medium text-[var(--window-text-secondary)] sm:text-[13.5px]">
                      {combo.subtitle}
                    </p>
                  </div>

                  {/* Aligned Footer Group: Included Items + Price & Action */}
                  <div className="mt-auto pt-4">
                    <p className="border-t border-[var(--window-border)] pt-3 text-[13px] font-semibold text-[var(--window-text)]">
                      شامل: {combo.items[0].nameFa} + {combo.items[1].nameFa}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--window-border)] pt-4">
                      <div className="flex flex-col">
                        <span className="text-[12.5px] font-medium tabular-nums text-[var(--window-text-muted)] line-through">
                          {formatPersianPrice(combo.originalPrice)}
                        </span>
                        <span className="text-base font-bold tabular-nums text-[var(--window-text)] sm:text-lg">
                          {formatPersianPrice(combo.comboPrice)}
                        </span>
                      </div>

                      {quantity > 0 ? (
                        <div className="flex items-center gap-1 rounded-lg border-[1.5px] border-[var(--window-border-strong)] bg-[var(--window-bg-alt)] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(cartKey, 1)}
                            aria-label={`افزایش تعداد ${combo.titleFa}`}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[var(--window-accent)] transition-colors hover:bg-[var(--window-bg)] hover:text-[var(--window-text)]"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                          <span className="min-w-[22px] text-center text-xs font-bold tabular-nums text-[var(--window-text)]">
                            {formatPersianNumber(quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(cartKey, -1)}
                            aria-label={`کاهش تعداد ${combo.titleFa}`}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[var(--window-text-secondary)] transition-colors hover:bg-[var(--window-bg)] hover:text-[var(--window-text)]"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddCombo(combo)}
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--window-btn-bg)] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                          <span>افزودن بسته به سفارش</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
