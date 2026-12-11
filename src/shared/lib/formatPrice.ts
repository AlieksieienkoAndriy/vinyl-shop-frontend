const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  currencyDisplay: 'narrowSymbol',
})

export function formatPrice(kopecks: number): string {
  return priceFormatter.format(kopecks / 100)
}
