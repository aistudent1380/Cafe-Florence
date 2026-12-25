import type { MenuItem } from './menuItems';

export type CupSizeId = 'medium' | 'large';
export type MilkTypeId = 'regular' | 'oat' | 'almond';
export type SweetnessId = 'none' | 'light' | 'normal';

export interface DrinkCustomization {
  size: CupSizeId;
  milk?: MilkTypeId;
  sweetness: SweetnessId;
  extraShot: boolean;
}

export interface CustomizationOption<T extends string> {
  id: T;
  label: string;
  priceDelta: number;
}

export const CUP_SIZE_OPTIONS: CustomizationOption<CupSizeId>[] = [
  { id: 'medium', label: 'متوسط', priceDelta: 0 },
  { id: 'large', label: 'بزرگ', priceDelta: 25000 },
];

export const MILK_TYPE_OPTIONS: CustomizationOption<MilkTypeId>[] = [
  { id: 'regular', label: 'شیر معمولی', priceDelta: 0 },
  { id: 'oat', label: 'شیر جو دوسر', priceDelta: 30000 },
  { id: 'almond', label: 'شیر بادام', priceDelta: 35000 },
];

export const SWEETNESS_OPTIONS: CustomizationOption<SweetnessId>[] = [
  { id: 'none', label: 'بدون شکر', priceDelta: 0 },
  { id: 'light', label: 'کم‌شیرین', priceDelta: 0 },
  { id: 'normal', label: 'معمولی', priceDelta: 0 },
];

export const EXTRA_SHOT_PRICE = 35000;

export interface CustomizationCapabilities {
  canCustomize: boolean;
  hasSize: boolean;
  hasMilk: boolean;
  hasSweetness: boolean;
  hasExtraShot: boolean;
}

export function getCustomizationCapabilities(item: MenuItem): CustomizationCapabilities {
  const isDrink = item.category === 'drinks';
  if (!isDrink) {
    return {
      canCustomize: false,
      hasSize: false,
      hasMilk: false,
      hasSweetness: false,
      hasExtraShot: false,
    };
  }

  return {
    canCustomize: true,
    hasSize: true,
    hasMilk: item.allergens.includes('لبنیات'),
    hasSweetness: true,
    hasExtraShot: item.productType === 'caffeinated',
  };
}

export function getDefaultCustomization(item: MenuItem): DrinkCustomization {
  const caps = getCustomizationCapabilities(item);
  return {
    size: 'medium',
    milk: caps.hasMilk ? 'regular' : undefined,
    sweetness: 'normal',
    extraShot: false,
  };
}

export function calculateCustomizationExtra(customization?: DrinkCustomization): number {
  if (!customization) return 0;
  let extra = 0;

  const sizeOpt = CUP_SIZE_OPTIONS.find((opt) => opt.id === customization.size);
  if (sizeOpt) extra += sizeOpt.priceDelta;

  if (customization.milk) {
    const milkOpt = MILK_TYPE_OPTIONS.find((opt) => opt.id === customization.milk);
    if (milkOpt) extra += milkOpt.priceDelta;
  }

  if (customization.extraShot) {
    extra += EXTRA_SHOT_PRICE;
  }

  return extra;
}

export function isDefaultCustomization(customization?: DrinkCustomization): boolean {
  if (!customization) return true;
  const isRegularMilk = !customization.milk || customization.milk === 'regular';
  return (
    customization.size === 'medium' &&
    isRegularMilk &&
    customization.sweetness === 'normal' &&
    !customization.extraShot
  );
}

export function buildItemCartKey(itemId: string, customization?: DrinkCustomization): string {
  if (!customization || isDefaultCustomization(customization)) {
    return itemId;
  }
  const milkKey = customization.milk ?? 'none';
  return `${itemId}::s=${customization.size}|m=${milkKey}|w=${customization.sweetness}|e=${customization.extraShot ? '1' : '0'}`;
}

export function formatCustomizationSummary(customization?: DrinkCustomization): string {
  if (!customization) return '';
  const parts: string[] = [];

  const sizeOpt = CUP_SIZE_OPTIONS.find((opt) => opt.id === customization.size);
  if (sizeOpt) parts.push(`سایز ${sizeOpt.label}`);

  if (customization.milk) {
    const milkOpt = MILK_TYPE_OPTIONS.find((opt) => opt.id === customization.milk);
    if (milkOpt) parts.push(milkOpt.label);
  }

  const sweetOpt = SWEETNESS_OPTIONS.find((opt) => opt.id === customization.sweetness);
  if (sweetOpt) parts.push(sweetOpt.label);

  if (customization.extraShot) {
    parts.push('شات اضافه اسپرسو');
  }

  return parts.join(' · ');
}
