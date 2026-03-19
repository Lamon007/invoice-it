import React from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'
import { formatAmount } from '../../../utils/currency.js'

export default function LineItems() {
  const { invoice, addLineItem, removeLineItem, updateLineItem } = useInvoice()
  const { lineItems, meta } = invoice

  return (
    <div className="f-sec">
      <div className="sec-lbl">Services / Line Items</div>

      <div className="li-cards">
        {lineItems.map((item, i) => {
          const amount = (parseFloat(item.qty) || 0) * (parseFloat(item.price) || 0)
          return (
            <div className="li-card" key={item.id}>
              <button
                className="li-rm-btn"
                onClick={() => removeLineItem(item.id)}
                disabled={lineItems.length === 1}
              >✕</button>

              <div className="li-num">Item {i + 1}</div>

              <div className="fg">
                <label style={{ fontSize: '.75rem', fontWeight: 500, color: 'var(--ink3)', marginBottom: '.3rem' }}>
                  Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Website Design, Logo, Copywriting..."
                  value={item.desc}
                  onChange={(e) => updateLineItem(item.id, { desc: e.target.value })}
                />
              </div>

              <div className="li-card-row">
                <div className="fg">
                  <label style={{ fontSize: '.75rem', fontWeight: 500, color: 'var(--ink3)', marginBottom: '.3rem' }}>
                    Quantity
                  </label>
                  <input
                    type="number"
                    placeholder="1"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    value={item.qty}
                    onChange={(e) => updateLineItem(item.id, { qty: e.target.value })}
                    style={{ textAlign: 'center' }}
                  />
                </div>
                <div className="fg">
                  <label style={{ fontSize: '.75rem', fontWeight: 500, color: 'var(--ink3)', marginBottom: '.3rem' }}>
                    Unit Price
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0"
                    value={item.price}
                    onChange={(e) => updateLineItem(item.id, { price: e.target.value.replace(/[^0-9.]/g, '') })}
                    style={{ textAlign: 'right' }}
                  />
                </div>
              </div>

              <div className="li-card-amount">
                <span className="li-amt-label">Line Total</span>
                <span className="li-amt-value">
                  {amount > 0 ? formatAmount(amount, meta.currency) : '—'}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <button className="btn-addline" onClick={addLineItem}>
        + Add Line Item
      </button>
    </div>
  )
}
