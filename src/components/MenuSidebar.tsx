import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  type MainCategoryId,
  SORT_OPTIONS,
  type SortOption,
  SUB_CATEGORIES,
  type SubCategoryId,
} from '../data/categories';
import { formatPersianPrice } from '../utils/persian';

interface MenuSidebarProps {
  mainTab: MainCategoryId;
  subCategory: SubCategoryId;
  priceRange: [number, number];
  minBound: number;
  maxBound: number;
  onlyPopular: boolean;
  onlyNew: boolean;
  sortBy: SortOption;
  hasActiveFilters: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectSubCategory: (sub: SubCategoryId) => void;
  onClearSubCategoryWithinTab: () => void;
  onChangePriceRange: (range: [number, number]) => void;
  onTogglePopular: (val: boolean) => void;
  onToggleNew: (val: boolean) => void;
  onChangeSort: (sort: SortOption) => void;
  onResetAll: () => void;
}

const FilterContent: React.FC<Omit<MenuSidebarProps, 'mobileOpen' | 'onCloseMobile'>> = ({
  mainTab,
  subCategory,
  priceRange,
  minBound,
  maxBound,
  onlyPopular,
  onlyNew,
  sortBy,
  hasActiveFilters,
  onSelectSubCategory,
  onClearSubCategoryWithinTab,
  onChangePriceRange,
  onTogglePopular,
  onToggleNew,
  onChangeSort,
  onResetAll,
}) => {
  const step = 5000;
  const maxPrice = priceRange[1];
  const isAllPrices = maxPrice >= maxBound;

  const visibleCategories =
    mainTab === 'drinks'
      ? [
          { id: 'all' as SubCategoryId, label: 'همه نوشیدنی‌ها', labelEn: 'All Drinks' },
          ...SUB_CATEGORIES.filter((c) => c.parent === 'drinks'),
        ]
      : mainTab === 'cheesecakes'
        ? []
        : SUB_CATEGORIES;

  return (
    <div className="flex flex-col gap-6">
      {/* Header + Reset */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
          <SlidersHorizontal className="h-4 w-4 text-[var(--accent-active)]" />
          <span>فیلتر و مرتب‌سازی</span>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-semibold text-[var(--accent-active)] transition-colors hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>حذف فیلترها</span>
          </button>
        )}
      </div>

      {/* Context-Aware Category Filter (Hidden when Cheesecakes tab is already active) */}
      {visibleCategories.length > 0 && (
        <div>
          <h3 className="mb-2.5 text-[13px] font-bold text-[var(--text-primary)]">
            {mainTab === 'drinks' ? 'نوع نوشیدنی' : 'دسته‌بندی'}
          </h3>
          <div className="flex flex-col gap-1.5">
            {visibleCategories.map((cat) => {
              const active = subCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    if (cat.id === 'all' && mainTab === 'drinks') {
                      onClearSubCategoryWithinTab();
                    } else {
                      onSelectSubCategory(cat.id);
                    }
                  }}
                  className={`flex min-h-[40px] cursor-pointer items-center justify-between rounded-lg border px-3 py-1.5 text-right text-sm transition-colors ${
                    active
                      ? 'border-[var(--border-strong)] bg-[var(--bg-surface-alt)] font-bold text-[var(--text-primary)] shadow-xs'
                      : 'border-transparent font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)]/60 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    dir="ltr"
                    className={`font-editorial-en text-[13px] font-semibold ${
                      active ? 'text-[var(--accent-active)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {cat.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Single Intuitive Max Price Slider */}
      <div className={visibleCategories.length > 0 ? 'border-t border-[var(--border-subtle)] pt-5' : ''}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="price-max-range" className="text-[13px] font-bold text-[var(--text-primary)]">
            سقف قیمت
          </label>
          <span className="text-[12.5px] font-bold tabular-nums text-[var(--accent-active)]">
            {isAllPrices ? 'همه قیمت‌ها' : `تا ${formatPersianPrice(maxPrice)}`}
          </span>
        </div>

        <input
          id="price-max-range"
          type="range"
          min={minBound}
          max={maxBound}
          step={step}
          value={maxPrice}
          onChange={(e) => onChangePriceRange([minBound, Number(e.target.value)])}
          className="florence-range h-2 w-full rounded-full bg-[var(--border-subtle)]"
        />

        <div className="mt-1.5 flex justify-between text-xs font-medium tabular-nums text-[var(--text-muted)]">
          <span>{formatPersianPrice(minBound)}</span>
          <span>{formatPersianPrice(maxBound)}</span>
        </div>
      </div>

      {/* Popular & New Toggles */}
      <div className="border-t border-[var(--border-subtle)] pt-5">
        <h3 className="mb-2.5 text-[13px] font-bold text-[var(--text-primary)]">انتخاب‌های ویژه</h3>
        <div className="flex flex-col gap-2.5">
          <label className="flex min-h-[40px] cursor-pointer items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]">
            <span>فقط محصولات محبوب</span>
            <input
              type="checkbox"
              checked={onlyPopular}
              onChange={(e) => onTogglePopular(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-primary)]"
            />
          </label>
          <label className="flex min-h-[40px] cursor-pointer items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]">
            <span>فقط محصولات جدید</span>
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => onToggleNew(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-primary)]"
            />
          </label>
        </div>
      </div>

      {/* Sort By */}
      <div className="border-t border-[var(--border-subtle)] pt-5">
        <label
          htmlFor="florence-sort-select"
          className="mb-2.5 block text-[13px] font-bold text-[var(--text-primary)]"
        >
          مرتب‌سازی
        </label>
        <select
          id="florence-sort-select"
          value={sortBy}
          onChange={(e) => onChangeSort(e.target.value as SortOption)}
          className="h-10 w-full cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 text-[13px] font-semibold text-[var(--text-primary)] focus:border-[var(--accent-secondary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export const MenuSidebar: React.FC<MenuSidebarProps> = (props) => {
  const { mobileOpen, onCloseMobile, ...rest } = props;

  return (
    <>
      {/* Desktop Sticky Sidebar (Right column in RTL) */}
      <aside className="hidden lg:block lg:w-[295px] lg:shrink-0">
        <div className="sticky top-24 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--card-shadow)] transition-colors duration-300">
          <FilterContent {...rest} />
        </div>
      </aside>

      {/* Mobile Bottom Sheet / Full Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="فیلترهای منو"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="absolute inset-0 bg-[#0D1714]/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="absolute right-0 bottom-0 left-0 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 pb-8 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="font-display-fa text-base font-bold text-[var(--text-primary)]">
                  فیلتر و مرتب‌سازی منو
                </span>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="بستن فیلترها"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <FilterContent {...rest} />
              <button
                type="button"
                onClick={onCloseMobile}
                className="mt-6 min-h-[44px] w-full cursor-pointer rounded-xl bg-[var(--accent-primary)] py-2.5 text-sm font-medium text-[var(--accent-btn-text)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                مشاهده نتایج
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
