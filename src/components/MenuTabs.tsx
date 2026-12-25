import React from 'react';
import { motion } from 'framer-motion';
import { CakeSlice, Coffee, LayoutGrid } from 'lucide-react';
import { MAIN_TABS, type MainCategoryId } from '../data/categories';

interface MenuTabsProps {
  activeTab: MainCategoryId;
  onSelectTab: (tab: MainCategoryId) => void;
}

const TAB_ITEMS: {
  id: MainCategoryId;
  label: string;
  labelEn: string;
}[] = [
  {
    id: 'all',
    label: 'همه منو',
    labelEn: 'Full Menu',
  },
  ...MAIN_TABS.map((t) => ({
    id: t.id as MainCategoryId,
    label: t.label,
    labelEn: t.labelEn,
  })),
];

export const MenuTabs: React.FC<MenuTabsProps> = ({ activeTab, onSelectTab }) => {
  return (
    <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center">
      <div
        role="tablist"
        aria-label="گروه‌های اصلی منو"
        className="grid w-full grid-cols-3 gap-1.5 rounded-xl border-[1.5px] border-[var(--window-border)] bg-[var(--window-bg)] p-1.5 shadow-[var(--card-shadow)] sm:gap-2.5 sm:p-2"
      >
        {TAB_ITEMS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.id === 'all' ? LayoutGrid : tab.id === 'drinks' ? Coffee : CakeSlice;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex min-h-[64px] cursor-pointer items-center justify-center rounded-lg px-2 py-2.5 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--window-accent)] sm:min-h-[70px] sm:px-4 ${
                isActive
                  ? 'text-[var(--window-btn-text)]'
                  : 'text-[var(--window-text-secondary)] hover:bg-[var(--window-bg-alt)] hover:text-[var(--window-text)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="florence-active-main-tab"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[var(--window-btn-bg)] shadow-md"
                />
              )}

              <span className="relative z-10 flex flex-col items-center justify-center gap-1.5 sm:flex-row sm:items-center sm:gap-3.5">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors sm:h-10 sm:w-10 ${
                    isActive
                      ? 'bg-white/15 text-current'
                      : 'bg-[var(--window-bg-alt)] text-[var(--window-accent)]'
                  }`}
                >
                  <Icon className="h-[19px] w-[19px] sm:h-[22px] sm:w-[22px]" strokeWidth={1.75} />
                </span>

                <span className="flex flex-col items-center sm:items-start sm:text-right">
                  <span className="font-display-fa text-[13px] leading-tight font-bold whitespace-nowrap sm:text-lg">
                    {tab.label}
                  </span>
                  <span
                    dir="ltr"
                    className={`font-editorial-en hidden text-right text-[13px] leading-snug font-medium sm:mt-0.5 sm:block sm:text-[14px] ${
                      isActive ? 'text-white/90' : 'text-[var(--window-text-muted)]'
                    }`}
                  >
                    {tab.labelEn}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
