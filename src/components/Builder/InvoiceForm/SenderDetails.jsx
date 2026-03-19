import React, { useRef } from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'

export default function SenderDetails() {
  const { invoice, updateSender } = useInvoice()
  const { sender } = invoice
  const fileRef = useRef()

  const handleLogo = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => updateSender({ logo: reader.result })
    reader.readAsDataURL(file)
  }

  return (
    <div className="f-sec">
      <div className="sec-lbl">Your Details</div>

      <div className="logo-up" onClick={() => fileRef.current.click()}>
        {sender.logo ? (
          <>
            <img src={sender.logo} alt="Logo" className="logo-prev" />
            <button
              className="logo-rm"
              onClick={(e) => { e.stopPropagation(); updateSender({ logo: null }) }}
            >✕</button>
          </>
        ) : (
          <div className="logo-ph">
            <div className="logo-ph-icon">🖼</div>
            <div className="logo-ph-t">Tap to upload logo</div>
            <div className="logo-ph-s">PNG, JPG up to 2MB</div>
          </div>
        )}
        <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleLogo} />
      </div>

      <div className="frow">
        <div className="fg">
          <label>Full Name / Business</label>
          <input type="text" placeholder="Your Name or Business" value={sender.name} onChange={(e) => updateSender({ name: e.target.value })} autoComplete="name" />
        </div>
        <div className="fg">
          <label>Email</label>
          <input type="email" placeholder="you@email.com" value={sender.email} onChange={(e) => updateSender({ email: e.target.value })} inputMode="email" autoComplete="email" />
        </div>
      </div>

      <div className="frow">
        <div className="fg">
          <label>Phone</label>
          <input type="tel" placeholder="+234 000 0000 000" value={sender.phone} onChange={(e) => updateSender({ phone: e.target.value })} inputMode="tel" autoComplete="tel" />
        </div>
        <div className="fg">
          <label>Address</label>
          <input type="text" placeholder="Lagos, Nigeria" value={sender.address} onChange={(e) => updateSender({ address: e.target.value })} />
        </div>
      </div>
    </div>
  )
}
