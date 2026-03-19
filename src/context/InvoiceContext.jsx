import React, { createContext, useContext, useState, useEffect } from 'react'

const InvoiceContext = createContext(null)

const defaultInvoice = {
  sender: { name: '', email: '', phone: '', address: '', logo: null },
  client: { name: '', email: '', address: '' },
  meta: {
    invoiceNumber: 'INV-001',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    currency: 'NGN',
    terms: '',
    notes: '',
  },
  lineItems: [{ id: 1, desc: '', qty: '', price: '' }],
  taxes: {
    nigeriaMode: false,
    vatEnabled: false,
    vatRate: 7.5,
    whtEnabled: false,
    whtRate: 5,
  },
  signatures: { freelancer: null, client: null },
}

export function InvoiceProvider({ children }) {
  const [invoice, setInvoice] = useState(() => {
    try {
      const saved = localStorage.getItem('invoiceit_draft')
      return saved ? JSON.parse(saved) : defaultInvoice
    } catch {
      return defaultInvoice
    }
  })

  useEffect(() => {
    try { localStorage.setItem('invoiceit_draft', JSON.stringify(invoice)) } catch {}
  }, [invoice])

  const updateSender = (data) =>
    setInvoice((p) => ({ ...p, sender: { ...p.sender, ...data } }))

  const updateClient = (data) =>
    setInvoice((p) => ({ ...p, client: { ...p.client, ...data } }))

  const updateMeta = (data) =>
    setInvoice((p) => ({ ...p, meta: { ...p.meta, ...data } }))

  const updateTaxes = (data) =>
    setInvoice((p) => ({ ...p, taxes: { ...p.taxes, ...data } }))

  const updateSignatures = (data) =>
    setInvoice((p) => ({ ...p, signatures: { ...p.signatures, ...data } }))

  const addLineItem = () =>
    setInvoice((p) => ({
      ...p,
      lineItems: [...p.lineItems, { id: Date.now(), desc: '', qty: '', price: '' }],
    }))

  const removeLineItem = (id) =>
    setInvoice((p) => ({ ...p, lineItems: p.lineItems.filter((l) => l.id !== id) }))

  const updateLineItem = (id, data) =>
    setInvoice((p) => ({
      ...p,
      lineItems: p.lineItems.map((l) => (l.id === id ? { ...l, ...data } : l)),
    }))

  const resetInvoice = () => {
    setInvoice(defaultInvoice)
    localStorage.removeItem('invoiceit_draft')
  }

  return (
    <InvoiceContext.Provider value={{
      invoice,
      updateSender, updateClient, updateMeta,
      updateTaxes, updateSignatures,
      addLineItem, removeLineItem, updateLineItem,
      resetInvoice,
    }}>
      {children}
    </InvoiceContext.Provider>
  )
}

export function useInvoice() {
  const ctx = useContext(InvoiceContext)
  if (!ctx) throw new Error('useInvoice must be inside InvoiceProvider')
  return ctx
}
