// Created once: building a formatter is expensive, and this function is called often
const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "UAH",
  currencyDisplay: "narrowSymbol",
});

export function formatPrice(kopecks: number): string {
  return priceFormatter.format(kopecks / 100);
}
