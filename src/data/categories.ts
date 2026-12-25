export type MainCategoryId = 'all' | 'drinks' | 'cheesecakes';

export type SubCategoryId =
  | 'all'
  | 'hot_coffee'
  | 'cold_coffee'
  | 'non_coffee'
  | 'cheesecake';

export type TemperatureFilter = 'all' | 'hot' | 'cold';

export type ProductTypeFilter = 'all' | 'caffeinated' | 'coffee_free' | 'dessert';

export type SortOption = 'default' | 'price_asc' | 'price_desc' | 'popular';

export interface MainTabItem {
  id: 'drinks' | 'cheesecakes';
  label: string;
  labelEn: string;
  subtitle: string;
}

export interface SubCategoryOption {
  id: SubCategoryId;
  label: string;
  labelEn: string;
  parent: MainCategoryId;
}

export const MAIN_TABS: MainTabItem[] = [
  {
    id: 'drinks',
    label: 'نوشیدنی‌ها',
    labelEn: 'Signature Beverages',
    subtitle: 'قهوه‌های گرم، قهوه‌های سرد و دمنوش‌های دست‌ساز',
  },
  {
    id: 'cheesecakes',
    label: 'چیزکیک‌ها',
    labelEn: 'Artisanal Cheesecakes',
    subtitle: 'چیزکیک‌های تازه با بافت ابریشمی و سس‌های خانگی',
  },
];

export const SUB_CATEGORIES: SubCategoryOption[] = [
  { id: 'all', label: 'همه', labelEn: 'All Selections', parent: 'all' },
  { id: 'hot_coffee', label: 'قهوه گرم', labelEn: 'Hot Coffee', parent: 'drinks' },
  { id: 'cold_coffee', label: 'قهوه سرد', labelEn: 'Cold Coffee', parent: 'drinks' },
  { id: 'non_coffee', label: 'نوشیدنی غیرقهوه‌ای', labelEn: 'Non-Coffee', parent: 'drinks' },
  { id: 'cheesecake', label: 'چیزکیک', labelEn: 'Cheesecakes', parent: 'cheesecakes' },
];

export const TEMPERATURE_OPTIONS: { id: TemperatureFilter; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'hot', label: 'گرم' },
  { id: 'cold', label: 'سرد' },
];

export const PRODUCT_TYPE_OPTIONS: { id: ProductTypeFilter; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'caffeinated', label: 'قهوه‌دار' },
  { id: 'coffee_free', label: 'بدون قهوه' },
  { id: 'dessert', label: 'دسر' },
];

export const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'default', label: 'پیشنهاد فلورانس' },
  { id: 'price_asc', label: 'ارزان‌ترین' },
  { id: 'price_desc', label: 'گران‌ترین' },
  { id: 'popular', label: 'محبوب‌ترین' },
];
