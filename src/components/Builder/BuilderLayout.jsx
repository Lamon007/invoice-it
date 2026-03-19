import React, { useState } from 'react'
import { useInvoice } from '../../context/InvoiceContext.jsx'
import InvoiceForm from './InvoiceForm/InvoiceForm.jsx'
import InvoicePreview from './InvoicePreview/InvoicePreview.jsx'
import './BuilderLayout.css'

export default function BuilderLayout({ onBack }) {
  const { resetInvoice } = useInvoice()
  const [tab, setTab] = useState('form') // 'form' | 'preview'

  const handleReset = () => {
    if (window.confirm('Reset all invoice data?')) resetInvoice()
  }

  return (
    <div className="builder">
      <header className="b-header">
        <div className="b-header-left">
          <button className="btn btn-back" onClick={onBack}>← Back</button>
          <div className="b-logo"><span className="b-logo-dot" />Invoice It</div>
        </div>
        <div className="b-saved"><span className="b-saved-dot" />Auto-saved</div>
        <div className="b-header-right">
          <button className="btn btn-reset" onClick={handleReset}>Reset</button>
        </div>
      </header>

      <div className="b-tabs">
        <button className={`b-tab ${tab === 'form' ? 'active' : ''}`} onClick={() => setTab('form')}>✏ Fill Invoice</button>
        <button className={`b-tab ${tab === 'preview' ? 'active' : ''}`} onClick={() => setTab('preview')}>👁 Preview</button>
      </div>

      <div className="b-body">
        <div className={`b-form-panel ${tab === 'preview' ? 'hidden' : ''}`}>
          <InvoiceForm onPreview={() => setTab('preview')} />
        </div>
        <div className={`b-preview-panel ${tab === 'form' ? 'hidden' : ''}`}>
          <InvoicePreview />
        </div>
      </div>
    </div>
  )
}
