import { useCallback, useMemo, useState } from 'react';
import {
  type MainCategoryId,
  PRODUCT_TYPE_OPTIONS,
  type ProductTypeFilter,
  SORT_OPTIONS,
  type SortOption,
  SUB_CATEGORIES,
  type SubCategoryId,
  TEMPERATURE_OPTIONS,
  type TemperatureFilter,
} from '../data/categories';
import { MENU_ITEMS, type MenuItem } from '../data/menuItems';
import { formatPersianPrice } from '../utils/persian';

export interface ActiveFilterChip {
  key: string;
  label: string;
  onRemove: () => void;
}

export function useMenuFilters() {
  const { minBound, maxBound } = useMemo(() => {
    const prices = MENU_ITEMS.map((item) => item.price);
    return {
      minBound: Math.min(...prices),
      maxBound: Math.max(...prices),
    };
  }, []);

  const [mainTab, setMainTab] = useState<MainCategoryId>('all');
  const [subCategory, setSubCategory] = useState<SubCategoryId>('all');
  const [temperature, setTemperature] = useState<TemperatureFilter>('all');
  const [productType, setProductType] = useState<ProductTypeFilter>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([minBound, maxBound]);
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [searchQuery, setSearchQuery] = useState('');

  const selectMainTab = useCallback((tab: MainCategoryId) => {
    setMainTab(tab);
    if (tab === 'all') {
      setSubCategory('all');
      setTemperature('all');
      setProductType('all');
    } else if (tab === 'drinks') {
      setSubCategory((prev) => (prev === 'cheesecake' ? 'all' : prev));
      setProductType((prev) => (prev === 'dessert' ? 'all' : prev));
    } else {
      setSubCategory('cheesecake');
      setTemperature('all');
      setProductType('all');
    }
  }, []);

  const selectSubCategory = useCallback((sub: SubCategoryId) => {
    setSubCategory(sub);
    setTemperature('all');
    setProductType('all');
    if (sub === 'all') {
      setMainTab('all');
    } else if (sub === 'cheesecake') {
      setMainTab('cheesecakes');
    } else {
      setMainTab('drinks');
    }
  }, []);

  const clearSubCategoryWithinTab = useCallback(() => {
    setSubCategory('all');
    setTemperature('all');
    setProductType('all');
  }, []);

  const updateSearchQuery = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.trim().length > 0) {
      setMainTab('all');
      setSubCategory('all');
    }
  }, []);

  const resetAllFilters = useCallback(() => {
    setMainTab('all');
    setSubCategory('all');
    setTemperature('all');
    setProductType('all');
    setPriceRange([minBound, maxBound]);
    setOnlyPopular(false);
    setOnlyNew(false);
    setSortBy('default');
    setSearchQuery('');
  }, [minBound, maxBound]);

  const filteredItems = useMemo<MenuItem[]>(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = MENU_ITEMS.filter((item) => {
      if (mainTab !== 'all' && item.category !== mainTab) return false;
      if (subCategory !== 'all' && item.subCategory !== subCategory) return false;
      if (temperature !== 'all' && item.temperature !== temperature) return false;
      if (productType !== 'all' && item.productType !== productType) return false;
      if (item.price < priceRange[0] || item.price > priceRange[1]) return false;
      if (onlyPopular && !item.isPopular) return false;
      if (onlyNew && !item.isNew) return false;

      if (normalizedQuery) {
        const haystack = [
          item.nameFa,
          item.nameEn,
          item.subCategoryLabel,
          item.description,
          item.ingredients.join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popular') {
      sorted.sort((a, b) => b.popularityRank - a.popularityRank);
    }

    return sorted;
  }, [
    mainTab,
    subCategory,
    temperature,
    productType,
    priceRange,
    onlyPopular,
    onlyNew,
    sortBy,
    searchQuery,
  ]);

  const activeChips = useMemo<ActiveFilterChip[]>(() => {
    const chips: ActiveFilterChip[] = [];

    if (searchQuery.trim()) {
      chips.push({
        key: 'search',
        label: `جستجو: «${searchQuery.trim()}»`,
        onRemove: () => setSearchQuery(''),
      });
    }

    if (subCategory !== 'all' && !(mainTab === 'cheesecakes' && subCategory === 'cheesecake')) {
      const found = SUB_CATEGORIES.find((c) => c.id === subCategory);
      if (found) {
        chips.push({
          key: 'subCategory',
          label: `دسته: ${found.label}`,
          onRemove: () => {
            setSubCategory('all');
          },
        });
      }
    }

    if (temperature !== 'all') {
      const found = TEMPERATURE_OPTIONS.find((t) => t.id === temperature);
      if (found) {
        chips.push({
          key: 'temperature',
          label: `دما: ${found.label}`,
          onRemove: () => setTemperature('all'),
        });
      }
    }

    if (productType !== 'all') {
      const found = PRODUCT_TYPE_OPTIONS.find((p) => p.id === productType);
      if (found) {
        chips.push({
          key: 'productType',
          label: `نوع: ${found.label}`,
          onRemove: () => setProductType('all'),
        });
      }
    }

    if (priceRange[0] > minBound || priceRange[1] < maxBound) {
      chips.push({
        key: 'price',
        label:
          priceRange[0] === minBound
            ? `تا ${formatPersianPrice(priceRange[1])}`
            : `قیمت: ${formatPersianPrice(priceRange[0])} تا ${formatPersianPrice(priceRange[1])}`,
        onRemove: () => setPriceRange([minBound, maxBound]),
      });
    }

    if (onlyPopular) {
      chips.push({
        key: 'popular',
        label: 'فقط محبوب‌ها',
        onRemove: () => setOnlyPopular(false),
      });
    }

    if (onlyNew) {
      chips.push({
        key: 'new',
        label: 'فقط جدیدها',
        onRemove: () => setOnlyNew(false),
      });
    }

    if (sortBy !== 'default') {
      const found = SORT_OPTIONS.find((s) => s.id === sortBy);
      if (found) {
        chips.push({
          key: 'sort',
          label: `مرتب‌سازی: ${found.label}`,
          onRemove: () => setSortBy('default'),
        });
      }
    }

    return chips;
  }, [
    searchQuery,
    subCategory,
    mainTab,
    temperature,
    productType,
    priceRange,
    minBound,
    maxBound,
    onlyPopular,
    onlyNew,
    sortBy,
  ]);

  return {
    minBound,
    maxBound,
    mainTab,
    subCategory,
    temperature,
    productType,
    priceRange,
    onlyPopular,
    onlyNew,
    sortBy,
    searchQuery,
    filteredItems,
    activeChips,
    setMainTab,
    selectMainTab,
    selectSubCategory,
    clearSubCategoryWithinTab,
    setTemperature,
    setProductType,
    setPriceRange,
    setOnlyPopular,
    setOnlyNew,
    setSortBy,
    updateSearchQuery,
    resetAllFilters,
  };
}
