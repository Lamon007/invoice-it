import React from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'

export default function ClientDetails() {
  const { invoice, updateClient } = useInvoice()
  const { client } = invoice

  return (
    <div className="f-sec">
      <div className="sec-lbl">Bill To</div>
      <div className="frow">
        <div className="fg">
          <label>Client Name</label>
          <input type="text" placeholder="Client or Company" value={client.name} onChange={(e) => updateClient({ name: e.target.value })} />
        </div>
        <div className="fg">
          <label>Client Email</label>
          <input type="email" placeholder="client@company.com" value={client.email} onChange={(e) => updateClient({ email: e.target.value })} inputMode="email" />
        </div>
      </div>
      <div className="fg" style={{ marginTop: '.65rem' }}>
        <label>Client Address</label>
        <input type="text" placeholder="Client address" value={client.address} onChange={(e) => updateClient({ address: e.target.value })} />
      </div>
    </div>
  )
}
