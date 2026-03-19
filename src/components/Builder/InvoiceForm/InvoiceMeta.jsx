import React from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'
import { CURRENCIES } from '../../../utils/currency.js'

export default function InvoiceMeta() {
  const { invoice, updateMeta } = useInvoice()
  const { meta } = invoice

  return (
    <div className="f-sec">
      <div className="sec-lbl">Invoice Details</div>

      <div className="frow">
        <div className="fg">
          <label>Invoice Number</label>
          <input type="text" value={meta.invoiceNumber} onChange={(e) => updateMeta({ invoiceNumber: e.target.value })} />
        </div>
        <div className="fg">
          <label>Currency</label>
          <select value={meta.currency} onChange={(e) => updateMeta({ currency: e.target.value })}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.symbol} — {c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="frow">
        <div className="fg">
          <label>Issue Date</label>
          <input type="date" value={meta.issueDate} onChange={(e) => updateMeta({ issueDate: e.target.value })} />
        </div>
        <div className="fg">
          <label>Due Date</label>
          <input type="date" value={meta.dueDate} onChange={(e) => updateMeta({ dueDate: e.target.value })} />
        </div>
      </div>

      <div className="fg" style={{ marginTop: '.65rem' }}>
        <label>Payment Terms</label>
        <select value={meta.terms} onChange={(e) => updateMeta({ terms: e.target.value })}>
          <option value="">Select terms</option>
          <option>Due on receipt</option>
          <option>Net 7</option>
          <option>Net 14</option>
          <option>Net 30</option>
          <option>Net 60</option>
        </select>
      </div>

      <div className="fg" style={{ marginTop: '.65rem' }}>
        <label>Notes / Payment Details</label>
        <textarea
          placeholder="Bank account, payment instructions, thank you note..."
          value={meta.notes}
          onChange={(e) => updateMeta({ notes: e.target.value })}
        />
      </div>
    </div>
  )
}
