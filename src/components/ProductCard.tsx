import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import type { MenuItem } from '../data/menuItems';
import { formatPersianNumber, formatPersianPrice } from '../utils/persian';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  quantityInCart?: number;
  onAddToCart?: (item: MenuItem) => void;
  onUpdateQuantity?: (id: string, delta: number) => void;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  onSelect,
  quantityInCart = 0,
  onAddToCart,
  onUpdateQuantity,
  featured = false,
}) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`مشاهده جزئیات ${item.nameFa}`}
      className={`florence-card group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border-[1.5px] border-[var(--window-border)] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] ${
        featured ? 'border-[var(--window-border-strong)]' : ''
      }`}
    >
      {/* Subtle traveling sheen on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-l from-transparent via-[var(--window-accent)]/[0.06] to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />

      {/* Product Image / Bespoke Illustration */}
      <ProductVisual item={item} aspectClass="aspect-[4/3]" />

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          {/* Clean Unboxed Metadata */}
          <div className="mb-1 flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--window-text-muted)]">
            <span className="truncate">{item.subCategoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{item.size}</span>
            {!item.isAvailable && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-[var(--window-warm)]">ناموجود</span>
              </>
            )}
          </div>

          <h3 className="font-display-fa text-[16px] leading-snug font-bold text-[var(--window-text)] transition-colors group-hover:text-[var(--window-accent)]">
            {item.nameFa}
          </h3>

          <p
            dir="ltr"
            className="font-editorial-en mt-0.5 text-right text-[13px] font-semibold text-[var(--window-accent)]"
          >
            {item.nameEn}
          </p>

          <p className="mt-2 line-clamp-1 text-[12px] leading-relaxed font-medium text-[var(--window-text-secondary)] sm:text-[12.5px]">
            {item.tastingNotes || item.description}
          </p>
        </div>

        {/* Footer: Exact Persian Price & Add to Cart */}
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--window-border)] pt-3">
          <span className="text-[13.5px] font-bold tabular-nums text-[var(--window-text)] sm:text-[14px]">
            {formatPersianPrice(item.price)}
          </span>

          {onAddToCart && onUpdateQuantity ? (
            quantityInCart > 0 ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-0.5 rounded-lg border border-[var(--window-border-strong)] bg-[var(--window-bg-alt)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, 1)}
                  aria-label={`افزایش تعداد ${item.nameFa}`}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--window-accent)] transition-colors hover:bg-[var(--window-bg)] hover:text-[var(--window-text)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[18px] text-center text-xs font-bold tabular-nums text-[var(--window-text)]">
                  {formatPersianNumber(quantityInCart)}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, -1)}
                  aria-label={`کاهش تعداد ${item.nameFa}`}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--window-text-secondary)] transition-colors hover:bg-[var(--window-bg)] hover:text-[var(--window-text)]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={!item.isAvailable}
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(item);
                }}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--window-btn-bg)] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[var(--window-btn-text)] transition-colors hover:bg-[var(--window-btn-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>افزودن</span>
              </button>
            )
          ) : (
            <span className="text-xs font-medium whitespace-nowrap text-[var(--window-accent)]">
              مشاهده جزئیات
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};
