import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Coffee, RotateCcw } from 'lucide-react';
import type { MenuItem } from '../data/menuItems';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  getItemQuantity: (id: string) => number;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onResetFilters: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  items,
  onSelectItem,
  getItemQuantity,
  onAddToCart,
  onUpdateQuantity,
  onResetFilters,
}) => {
  if (items.length === 0) {
    return (
      <div className="florence-card flex flex-col items-center justify-center rounded-xl border px-6 py-16 text-center">
        <Coffee className="mb-4 h-10 w-10 text-[var(--window-accent)]" />
        <p className="font-display-fa text-lg font-bold text-[var(--window-text)]">
          متأسفیم، محصولی در این بخش پیدا نشد.
        </p>
        <p className="mt-2 max-w-md text-[13.5px] leading-relaxed font-medium text-[var(--window-text-secondary)]">
          برای مشاهده همه نوشیدنی‌ها و چیزکیک‌های فلورانس به منوی کامل بازگردید.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--window-border-strong)] bg-[var(--window-bg)] px-5 py-2 text-[13px] font-semibold text-[var(--window-accent)] transition-colors hover:border-[var(--window-btn-bg)] hover:bg-[var(--window-btn-bg)] hover:text-[var(--window-btn-text)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>مشاهده همه منو</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            onSelect={onSelectItem}
            quantityInCart={getItemQuantity(item.id)}
            onAddToCart={onAddToCart}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
