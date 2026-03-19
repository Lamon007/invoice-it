import React from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'
import { generatePDF } from '../../../utils/generatePDF.js'
import SenderDetails from './SenderDetails.jsx'
import ClientDetails from './ClientDetails.jsx'
import InvoiceMeta from './InvoiceMeta.jsx'
import LineItems from './LineItems.jsx'
import NigeriaTax from './NigeriaTax.jsx'
import Signatures from './Signatures.jsx'
import './InvoiceForm.css'

export default function InvoiceForm({ onPreview }) {
  const { invoice } = useInvoice()
  const [generating, setGenerating] = React.useState(false)

  const handlePDF = async () => {
    setGenerating(true)
    await generatePDF('invoice-doc', invoice.meta.invoiceNumber || 'invoice')
    setGenerating(false)
  }

  return (
    <div className="form-scroll">
      <div className="form-inner">
        <SenderDetails />
        <div className="f-div" />
        <ClientDetails />
        <div className="f-div" />
        <InvoiceMeta />
        <div className="f-div" />
        <LineItems />
        <div className="f-div" />
        <NigeriaTax />
        <div className="f-div" />
        <Signatures />
      </div>

      {/* Mobile bottom bar */}
      <div className="mob-bar">
        <button className="mob-btn sec" onClick={onPreview}>👁 Preview</button>
        <button className="mob-btn pri" onClick={handlePDF} disabled={generating}>
          {generating ? 'Generating...' : '⬇ Download PDF'}
        </button>
      </div>
    </div>
  )
}
