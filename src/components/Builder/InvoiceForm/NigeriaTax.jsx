import React from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'

export default function NigeriaTax() {
  const { invoice, updateTaxes } = useInvoice()
  const { taxes } = invoice

  return (
    <div className="f-sec">
      <div className="ng-header">
        <div className="sec-lbl" style={{ border: 'none', margin: 0, padding: 0 }}>
          🇳🇬 Nigeria Tax Mode
        </div>
        <div className="toggle-wrap" onClick={() => updateTaxes({ nigeriaMode: !taxes.nigeriaMode })}>
          <div className={`toggle ${taxes.nigeriaMode ? 'on' : ''}`} />
          <span className="tgl-lbl">{taxes.nigeriaMode ? 'On' : 'Off'}</span>
        </div>
      </div>

      {taxes.nigeriaMode && (
        <div className="tax-box">
          <div className="tax-info">
            ℹ <span>Finance Act 2025. VAT (7.5%) if turnover &gt; ₦25M. WHT deducted by client, remitted to FIRS.</span>
          </div>

          {/* VAT */}
          <div className="tax-row">
            <div className="tax-left">
              <div className="toggle-wrap" onClick={() => updateTaxes({ vatEnabled: !taxes.vatEnabled })}>
                <div className={`toggle ${taxes.vatEnabled ? 'on' : ''}`} />
              </div>
              <div>
                <div className="tax-name">VAT</div>
                <div className="tax-desc">Auto-calculated on subtotal</div>
              </div>
            </div>
            {taxes.vatEnabled && (
              <div className="tax-rate-wrap">
                <input
                  type="number"
                  value={taxes.vatRate}
                  min="0"
                  max="100"
                  step="0.5"
                  inputMode="decimal"
                  onChange={(e) => updateTaxes({ vatRate: parseFloat(e.target.value) || 0 })}
                />
                <span className="rate-sym">%</span>
              </div>
            )}
          </div>

          <div style={{ height: 1, background: 'rgba(0,135,81,.15)' }} />

          {/* WHT */}
          <div className="tax-row">
            <div className="tax-left">
              <div className="toggle-wrap" onClick={() => updateTaxes({ whtEnabled: !taxes.whtEnabled })}>
                <div className={`toggle ${taxes.whtEnabled ? 'on' : ''}`} />
              </div>
              <div>
                <div className="tax-name">Withholding Tax (WHT)</div>
                <div className="tax-desc">Deducted by client</div>
              </div>
            </div>
            {taxes.whtEnabled && (
              <div className="tax-rate-wrap">
                <select value={taxes.whtRate} onChange={(e) => updateTaxes({ whtRate: parseFloat(e.target.value) })}>
                  <option value={5}>5%</option>
                  <option value={10}>10%</option>
                </select>
              </div>
            )}
          </div>

          {taxes.whtEnabled && (
            <div className="wht-note">
              💡 WHT shown as deduction. Client remits to FIRS on your behalf.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
