import { FLORENCE_ASSETS } from './assets';
import { MENU_ITEMS, type MenuItem } from './menuItems';

export interface ComboDefinition {
  id: string;
  titleFa: string;
  titleEn: string;
  subtitle: string;
  occasion: string;
  itemIds: [string, string];
  comboPrice: number;
  image: string;
}

export interface ResolvedCombo extends ComboDefinition {
  items: [MenuItem, MenuItem];
  originalPrice: number;
  savingsAmount: number;
}

const COMBO_DEFINITIONS: ComboDefinition[] = [
  {
    id: 'combo-pistachio-latte',
    titleFa: 'دوئت پسته و لاته',
    titleEn: 'Pistachio & Latte Duo',
    subtitle: 'هماهنگی لطیف شیر بخارداده‌شده و اسپرسوی تازه در کنار کرم پسته ایرانی برشته.',
    occasion: 'پیشنهاد صبح و میان‌وعده',
    itemIds: ['cafe-latte', 'pistachio-cheesecake'],
    comboPrice: 330000,
    image: FLORENCE_ASSETS.comboPistachioLatte,
  },
  {
    id: 'combo-iced-lotus',
    titleFa: 'عصرانه خنک لوتوس',
    titleEn: 'Iced Caramel & Lotus',
    subtitle: 'طراوت آیس کارامل لاته در کنار بافت کاراملی و ترد چیزکیک بیسکاف لوتوس.',
    occasion: 'محبوب‌ترین ترکیب عصرانه',
    itemIds: ['iced-caramel-latte', 'lotus-cheesecake'],
    comboPrice: 340000,
    image: FLORENCE_ASSETS.comboIcedLotus,
  },
  {
    id: 'combo-tea-chocolate',
    titleFa: 'آرامش چای و شکلات',
    titleEn: 'Brewed Tea & Dark Velvet',
    subtitle: 'عطر گرم چای سیاه دم‌کشیده در قوری چینی همراه با گاناش غنی شکلات تلخ بلژیکی.',
    occasion: 'مناسب دورهمی آرام',
    itemIds: ['persian-tea', 'chocolate-cheesecake'],
    comboPrice: 250000,
    image: FLORENCE_ASSETS.comboTeaChocolate,
  },
];

export const CURATED_COMBOS: ResolvedCombo[] = COMBO_DEFINITIONS.map((combo) => {
  const first = MENU_ITEMS.find((m) => m.id === combo.itemIds[0]);
  const second = MENU_ITEMS.find((m) => m.id === combo.itemIds[1]);
  if (!first || !second) return null;
  const originalPrice = first.price + second.price;
  return {
    ...combo,
    items: [first, second],
    originalPrice,
    savingsAmount: Math.max(0, originalPrice - combo.comboPrice),
  };
}).filter((c): c is ResolvedCombo => c !== null);
