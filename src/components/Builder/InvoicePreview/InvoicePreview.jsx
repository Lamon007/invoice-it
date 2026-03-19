import React, { useState } from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'
import { useInvoiceTotals } from '../../../hooks/useInvoiceTotals.js'
import { formatAmount, getSymbol } from '../../../utils/currency.js'
import { generatePDF } from '../../../utils/generatePDF.js'
import './InvoicePreview.css'

export default function InvoicePreview() {
  const { invoice } = useInvoice()
  const { sender, client, meta, lineItems, taxes, signatures } = invoice
  const totals = useInvoiceTotals(invoice)
  const [generating, setGenerating] = useState(false)

  const fmt = (n) => formatAmount(n, meta.currency)

  const handlePDF = async () => {
    setGenerating(true)
    await generatePDF('invoice-doc', meta.invoiceNumber || 'invoice')
    setGenerating(false)
  }

  return (
    <div className="preview-wrap">
      <div className="preview-bar">
        <span className="preview-lbl">Live Preview</span>
        <button className="preview-pdf-btn" onClick={handlePDF} disabled={generating}>
          {generating ? 'Generating...' : '⬇ Download PDF'}
        </button>
      </div>

      {/* The actual invoice document — this is what gets captured for PDF */}
      <div className="inv-doc" id="invoice-doc">

        {/* Header */}
        <div className="inv-hdr">
          <div>
            {sender.logo && <img src={sender.logo} alt="Logo" className="inv-logo" />}
            <div className="inv-from-name">{sender.name || 'Your Name'}</div>
            {sender.email && <div className="inv-from-d">{sender.email}</div>}
            {sender.phone && <div className="inv-from-d">{sender.phone}</div>}
            {sender.address && <div className="inv-from-d">{sender.address}</div>}
          </div>
          <div className="inv-title-wrap">
            <div className="inv-title">INVOICE</div>
            <div className="inv-num">{meta.invoiceNumber || 'INV-001'}</div>
          </div>
        </div>

        <div className="inv-rule" />

        {/* Meta */}
        <div className="inv-meta">
          <div>
            <span className="inv-ml">Bill To</span>
            <div className="inv-cn">{client.name || 'Client Name'}</div>
            {client.email && <div className="inv-cd">{client.email}</div>}
            {client.address && <div className="inv-cd">{client.address}</div>}
          </div>
          <div className="inv-dates">
            <div className="inv-dr"><span className="inv-ml" style={{ margin: 0 }}>Issue Date</span><span className="inv-dv">{meta.issueDate || '—'}</span></div>
            {meta.dueDate && <div className="inv-dr"><span className="inv-ml" style={{ margin: 0 }}>Due Date</span><span className="inv-dv inv-due">{meta.dueDate}</span></div>}
            {meta.terms && <div className="inv-dr"><span className="inv-ml" style={{ margin: 0 }}>Terms</span><span className="inv-dv">{meta.terms}</span></div>}
            <div className="inv-dr"><span className="inv-ml" style={{ margin: 0 }}>Currency</span><span className="inv-dv">{meta.currency}</span></div>
          </div>
        </div>

        {/* Line items table */}
        <table className="inv-tbl">
          <thead>
            <tr>
              <th style={{ width: '40%' }}>Description</th>
              <th className="r" style={{ width: '10%' }}>Qty</th>
              <th className="r" style={{ width: '25%' }}>Unit Price</th>
              <th className="r" style={{ width: '25%' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((item) => {
              const qty = parseFloat(item.qty) || 0
              const price = parseFloat(item.price) || 0
              const amount = qty * price
              return (
                <tr key={item.id}>
                  <td>{item.desc || <span className="inv-empty">—</span>}</td>
                  <td className="r">{item.qty || '—'}</td>
                  <td className="r mono">{price > 0 ? fmt(price) : <span className="inv-empty">—</span>}</td>
                  <td className="r mono">{amount > 0 ? fmt(amount) : <span className="inv-empty">—</span>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {/* Totals */}
        <div className="inv-totals-wrap">
          <div className="inv-totals">
            <div className="inv-tr"><span>Subtotal</span><span>{fmt(totals.subtotal)}</span></div>
            {taxes.nigeriaMode && taxes.vatEnabled && (
              <div className="inv-tr"><span>VAT ({totals.vatRate}%)</span><span>{fmt(totals.vatAmount)}</span></div>
            )}
            <div className="inv-tr inv-tr-main"><span>Invoice Total</span><span>{fmt(totals.invoiceTotal)}</span></div>
            {taxes.nigeriaMode && taxes.whtEnabled && (
              <>
                <div className="inv-tr inv-tr-wht">
                  <span>WHT ({totals.whtRate}%) <span className="inv-wht-sub">by client</span></span>
                  <span>− {fmt(totals.whtAmount)}</span>
                </div>
                <div className="inv-tr inv-tr-recv">
                  <span>You'll Receive<span className="inv-recv-sub"> after WHT</span></span>
                  <span className="inv-recv-amt">{fmt(totals.amountReceivable)}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Notes */}
        {meta.notes && (
          <div className="inv-notes">
            <div className="inv-nl">Notes &amp; Payment Details</div>
            <div className="inv-nt">{meta.notes}</div>
          </div>
        )}

        {/* Nigeria tax badge */}
        {taxes.nigeriaMode && (
          <div className="inv-ng-badge">
            🇳🇬 Tax per Nigeria Finance Act 2025 · VAT {totals.vatRate}% · WHT {totals.whtRate}%
          </div>
        )}

        {/* Signatures */}
        <div className="inv-sigs">
          <div className="inv-sb">
            <div className="inv-sa">
              {signatures.freelancer && <img src={signatures.freelancer} alt="sig" className="inv-sig-img" />}
            </div>
            <div className="inv-sl" />
            <div className="inv-sn">{sender.name || 'Freelancer'}</div>
            <div className="inv-ss">Authorized Signature</div>
          </div>
          <div className="inv-sb">
            <div className="inv-sa">
              {signatures.client && <img src={signatures.client} alt="sig" className="inv-sig-img" />}
            </div>
            <div className="inv-sl" />
            <div className="inv-sn">{client.name || 'Client'}</div>
            <div className="inv-ss">Client Signature</div>
          </div>
        </div>

        <div className="inv-foot">Invoice It — Professional Invoice Builder</div>
      </div>
    </div>
  )
}
