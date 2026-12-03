const priceFormatter = new Intl.NumberFormat("ru-KZ", {
  maximumFractionDigits: 0,
});

/** 24990 → «24 990 ₸» (перед ₸ — неразрывный пробел, чтобы знак не переносился). */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} ₸`;
}
