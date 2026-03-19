import { useMemo } from 'react'

export function useInvoiceTotals(invoice) {
  return useMemo(() => {
    const { lineItems, taxes } = invoice

    const subtotal = lineItems.reduce((sum, item) => {
      return sum + (parseFloat(item.qty) || 0) * (parseFloat(item.price) || 0)
    }, 0)

    const vatRate = taxes.nigeriaMode && taxes.vatEnabled ? taxes.vatRate : 0
    const vatAmount = parseFloat((subtotal * vatRate / 100).toFixed(2))
    const invoiceTotal = parseFloat((subtotal + vatAmount).toFixed(2))

    const whtRate = taxes.nigeriaMode && taxes.whtEnabled ? taxes.whtRate : 0
    const whtAmount = parseFloat((invoiceTotal * whtRate / 100).toFixed(2))
    const amountReceivable = parseFloat((invoiceTotal - whtAmount).toFixed(2))

    return { subtotal, vatRate, vatAmount, invoiceTotal, whtRate, whtAmount, amountReceivable }
  }, [invoice.lineItems, invoice.taxes])
}
