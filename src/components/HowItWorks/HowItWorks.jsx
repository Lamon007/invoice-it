import React, { useEffect } from 'react'
import './HowItWorks.css'

const steps = [
  {
    num: '01',
    color: 'gold',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c9a05a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>
        <path d="M9 10h1m-1 4h6m-6 4h4"/>
        <path d="M18.5 2.5l3 3L13 14h-3v-3l8.5-8.5z"/>
      </svg>
    ),
    title: 'Fill in your details',
    desc: 'Add your name, client info, services and unit prices. The invoice preview updates live as you type.',
  },
  {
    num: '02',
    color: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#008751" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-6-6z"/>
        <path d="M9 3v6h6"/>
        <line x1="8" y1="13" x2="16" y2="13"/>
        <line x1="8" y1="17" x2="13" y2="17"/>
      </svg>
    ),
    title: 'Apply Nigeria tax',
    desc: 'Toggle VAT (7.5%) and WHT (5–10%). Your invoice total and take-home amount calculate automatically.',
  },
  {
    num: '03',
    color: 'red',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#c84b2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
    ),
    title: 'Download your PDF',
    desc: 'Hit Download PDF. A clean branded invoice lands on your device — ready to send to your client.',
  },
]

export default function HowItWorks({ onClose, onStart }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="hiw-overlay" onClick={handleOverlayClick}>
      <div className="hiw-modal">
        <button className="hiw-close" onClick={onClose}>✕</button>
        <div className="hiw-eyebrow">How it works</div>
        <h2 className="hiw-title">3 steps to a<br /><em>professional invoice</em></h2>
        <p className="hiw-sub">No account. No software. Done in minutes from any device.</p>

        <div className="hiw-steps">
          {steps.map((s) => (
            <div className="hiw-step" key={s.num}>
              <div className="hiw-num">Step {s.num}</div>
              <div className={`hiw-icon hiw-icon--${s.color}`}>{s.icon}</div>
              <div className="hiw-sname">{s.title}</div>
              <div className="hiw-sdesc">{s.desc}</div>
            </div>
          ))}
        </div>

        <button className="hiw-cta" onClick={() => { onClose(); onStart() }}>
          Create my invoice now
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
