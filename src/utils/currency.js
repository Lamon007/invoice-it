export const CURRENCIES = [
  { code: 'NGN', symbol: '₦', label: 'Nigerian Naira' },
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'GBP', symbol: '£', label: 'British Pound' },
  { code: 'EUR', symbol: '€', label: 'Euro' },
]

export function getSymbol(code) {
  return CURRENCIES.find((c) => c.code === code)?.symbol || '₦'
}

export function formatAmount(amount, code = 'NGN') {
  const sym = getSymbol(code)
  return sym + Number(amount || 0).toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
