import React, { useState } from 'react'
import HowItWorks from '../HowItWorks/HowItWorks.jsx'
import './Landing.css'

export default function Landing({ onStart }) {
  const [showHIW, setShowHIW] = useState(false)

  return (
    <div className="landing">
      <div className="bg-atmos" />
      <div className="bg-glow" />

      {/* SVG Trolley Illustration */}
      <div className="l-illus">
        <svg viewBox="0 0 520 560" xmlns="http://www.w3.org/2000/svg" fill="none">
          <g stroke="white" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
            <path d="M60 90 Q70 75 85 80 Q88 65 105 68 Q120 55 135 68 Q150 60 155 75 Q168 72 170 85 Q175 95 165 100 Q60 100 60 90Z" strokeWidth="2.5" opacity="0.5"/>
            <path d="M310 48 Q318 36 330 40 Q333 28 346 31 Q358 22 368 31 Q378 26 380 37 Q390 35 391 45 Q394 53 386 57 Q310 57 310 48Z" strokeWidth="2" opacity="0.4"/>
            <path d="M430 90 L433 80 L436 90 L446 93 L436 96 L433 106 L430 96 L420 93Z" strokeWidth="1.8" opacity="0.6"/>
            <path d="M80 200 L82 194 L84 200 L90 202 L84 204 L82 210 L80 204 L74 202Z" strokeWidth="1.5" opacity="0.5"/>
            <path d="M460 380 L462 375 L464 380 L469 382 L464 384 L462 389 L460 384 L455 382Z" strokeWidth="1.5" opacity="0.45"/>
            <circle cx="395" cy="145" r="3" strokeWidth="2" opacity="0.5"/>
            <circle cx="475" cy="260" r="2" strokeWidth="2" opacity="0.4"/>
            <path d="M488 200 L492 192 L496 200 L492 208Z" strokeWidth="1.8" opacity="0.55"/>
            <path d="M155 220 L370 220 L345 400 L130 400Z" strokeWidth="3"/>
            <line x1="193" y1="222" x2="178" y2="398" strokeWidth="1.8" opacity="0.7"/>
            <line x1="231" y1="222" x2="220" y2="398" strokeWidth="1.8" opacity="0.7"/>
            <line x1="269" y1="222" x2="262" y2="398" strokeWidth="1.8" opacity="0.7"/>
            <line x1="307" y1="222" x2="304" y2="398" strokeWidth="1.8" opacity="0.7"/>
            <line x1="345" y1="222" x2="346" y2="398" strokeWidth="1.8" opacity="0.7"/>
            <line x1="133" y1="268" x2="367" y2="268" strokeWidth="1.8" opacity="0.7"/>
            <line x1="128" y1="316" x2="363" y2="316" strokeWidth="1.8" opacity="0.7"/>
            <line x1="124" y1="364" x2="358" y2="364" strokeWidth="1.8" opacity="0.7"/>
            <path d="M100 180 L165 180 L165 220" strokeWidth="3.5"/>
            <line x1="85" y1="180" x2="100" y2="180" strokeWidth="5" strokeLinecap="round"/>
            <line x1="125" y1="400" x2="350" y2="400" strokeWidth="3.5"/>
            <circle cx="168" cy="430" r="22" strokeWidth="3"/>
            <circle cx="168" cy="430" r="8" strokeWidth="2"/>
            <circle cx="322" cy="430" r="22" strokeWidth="3"/>
            <circle cx="322" cy="430" r="8" strokeWidth="2"/>
            <rect x="148" y="110" width="88" height="118" rx="4" strokeWidth="2.8" transform="rotate(-8 192 169)"/>
            <line x1="158" y1="135" x2="222" y2="128" strokeWidth="1.8" opacity="0.7" transform="rotate(-8 192 169)"/>
            <line x1="158" y1="148" x2="222" y2="141" strokeWidth="1.5" opacity="0.55" transform="rotate(-8 192 169)"/>
            <line x1="158" y1="161" x2="222" y2="154" strokeWidth="1.5" opacity="0.55" transform="rotate(-8 192 169)"/>
            <line x1="158" y1="174" x2="222" y2="167" strokeWidth="1.5" opacity="0.55" transform="rotate(-8 192 169)"/>
            <text x="192" y="208" fontSize="22" strokeWidth="2" textAnchor="middle" fontFamily="serif" transform="rotate(-8 192 208)" opacity="0.9">₦</text>
            <rect x="228" y="100" width="80" height="108" rx="4" strokeWidth="2.8" transform="rotate(6 268 154)"/>
            <line x1="238" y1="122" x2="298" y2="124" strokeWidth="1.8" opacity="0.7" transform="rotate(6 268 154)"/>
            <line x1="238" y1="136" x2="298" y2="138" strokeWidth="1.5" opacity="0.55" transform="rotate(6 268 154)"/>
            <line x1="238" y1="150" x2="298" y2="152" strokeWidth="1.5" opacity="0.55" transform="rotate(6 268 154)"/>
            <text x="268" y="200" fontSize="18" strokeWidth="2" textAnchor="middle" fontFamily="serif" transform="rotate(6 268 200)" opacity="0.9">INV</text>
            <rect x="305" y="120" width="68" height="90" rx="4" strokeWidth="2.5" transform="rotate(14 339 165)"/>
            <line x1="313" y1="140" x2="365" y2="147" strokeWidth="1.5" opacity="0.6" transform="rotate(14 339 165)"/>
            <line x1="313" y1="153" x2="365" y2="160" strokeWidth="1.5" opacity="0.5" transform="rotate(14 339 165)"/>
            <rect x="370" y="60" width="62" height="82" rx="3" strokeWidth="2.2" transform="rotate(22 401 101)"/>
            <text x="401" y="128" fontSize="14" strokeWidth="1.8" textAnchor="middle" fontFamily="serif" transform="rotate(22 401 128)" opacity="0.8">₦</text>
            <rect x="340" y="370" width="12" height="90" rx="3" strokeWidth="2.2" transform="rotate(-35 346 415)"/>
          </g>
          <g opacity="0.9">
            <path d="M88 440 L100 395 L118 435 L160 425 L130 455 L145 500 L100 475 L58 502 L70 457 L40 428Z" fill="#c9a05a" stroke="#c9a05a" strokeWidth="1.5" strokeLinejoin="round" opacity="0.85"/>
            <circle cx="88" cy="448" r="3.5" fill="#1a1f2e"/>
            <circle cx="111" cy="444" r="3.5" fill="#1a1f2e"/>
            <path d="M86 460 Q100 472 114 460" stroke="#1a1f2e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </g>
        </svg>
      </div>

      <nav className="l-nav">
        <div className="l-logo"><span className="l-logo-dot" />Invoice It</div>
        <div className="l-pill">🇳🇬 Built for Nigerian Freelancers</div>
      </nav>

      <div className="l-body">
        <div className="l-hero">
          <div className="l-eyebrow">
            <div className="l-eyebrow-line" />
            <span className="l-eyebrow-text">Free · No signup · Nigeria Tax Ready</span>
          </div>
          <h1 className="l-h1">Professional invoices,<br /><em>done in minutes.</em></h1>
          <p className="l-sub">Create client-ready invoices with VAT and withholding tax baked in. Built for Nigerian freelancers who mean business.</p>
          <div className="l-actions">
            <button className="l-btn-main" onClick={onStart}>
              Create Invoice
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="l-btn-ghost" onClick={() => setShowHIW(true)}>
              See how it works <span className="l-ghost-arr">→</span>
            </button>
          </div>
        </div>

        <div className="l-right">
          <div className="l-ng"><span className="l-ng-dot" /><span className="l-ng-text">Nigeria Finance Act 2025</span></div>
          <div className="l-stat"><div className="l-stat-num">₦<em>0</em></div><div className="l-stat-lbl">Always free to use</div></div>
          <div className="l-stat"><div className="l-stat-num"><em>7.5</em>%</div><div className="l-stat-lbl">VAT auto-calculated</div></div>
        </div>
      </div>

      <div className="l-footer">
        <span className="l-footer-note">Invoice It — Professional Invoice Builder</span>
        <div className="l-footer-tags">
          <span className="l-ftag"><span className="l-ftag-dot" />Logo upload</span>
          <span className="l-ftag"><span className="l-ftag-dot" />Signature pads</span>
          <span className="l-ftag"><span className="l-ftag-dot" />PDF export</span>
        </div>
      </div>

      {showHIW && <HowItWorks onClose={() => setShowHIW(false)} onStart={onStart} />}
    </div>
  )
}
