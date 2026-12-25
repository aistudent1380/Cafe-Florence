const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatPersianPrice(priceInToman: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(priceInToman).replace(/,/g, '٬');
  return `${toPersianDigits(formatted)} تومان`;
}

export function formatPersianNumber(value: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(value).replace(/,/g, '٬');
  return toPersianDigits(formatted);
}
