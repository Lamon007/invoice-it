import React, { useRef, useState, useEffect } from 'react'
import { useInvoice } from '../../../context/InvoiceContext.jsx'

function SigPad({ label, sigKey }) {
  const { invoice, updateSignatures } = useInvoice()
  const canvasRef = useRef()
  const [mode, setMode] = useState('draw')
  const [drawn, setDrawn] = useState(false)
  const fileRef = useRef()
  const drawing = useRef(false)

  const getPos = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const sx = canvas.width / rect.width
    const sy = canvas.height / rect.height
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * sx,
        y: (e.touches[0].clientY - rect.top) * sy,
      }
    }
    return { x: (e.clientX - rect.left) * sx, y: (e.clientY - rect.top) * sy }
  }

  const startDraw = (e) => {
    e.preventDefault()
    drawing.current = true
    const ctx = canvasRef.current.getContext('2d')
    const p = getPos(e)
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
  }

  const draw = (e) => {
    if (!drawing.current) return
    e.preventDefault()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const p = getPos(e)
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#0f0f0f'
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
    setDrawn(true)
    updateSignatures({ [sigKey]: canvas.toDataURL() })
  }

  const endDraw = () => { drawing.current = false }

  const clearSig = () => {
    const canvas = canvasRef.current
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
    setDrawn(false)
    updateSignatures({ [sigKey]: null })
  }

  const handleUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => updateSignatures({ [sigKey]: reader.result })
    reader.readAsDataURL(file)
  }

  const currentSig = invoice.signatures[sigKey]

  return (
    <div className="sig-blk">
      <div className="sig-top">
        <span className="sig-title">{label}</span>
        <div className="sig-tabs">
          <button className={`sig-tab ${mode === 'draw' ? 'on' : ''}`} onClick={() => setMode('draw')}>Draw</button>
          <button className={`sig-tab ${mode === 'upload' ? 'on' : ''}`} onClick={() => setMode('upload')}>Upload</button>
        </div>
      </div>

      {mode === 'draw' ? (
        <div className="cvs-wrap">
          <canvas
            ref={canvasRef}
            className="sig-canvas"
            width={360}
            height={120}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={endDraw}
            onMouseLeave={endDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={endDraw}
          />
          {!drawn && <div className="cvs-hint">Sign here</div>}
          {drawn && <button className="sig-clr" onClick={clearSig}>Clear</button>}
        </div>
      ) : (
        <div className="sig-up-area" onClick={() => fileRef.current.click()}>
          {currentSig && mode === 'upload' ? (
            <img src={currentSig} alt="signature" className="sig-prev" />
          ) : (
            <span className="sig-up-hint">Tap to upload signature</span>
          )}
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleUpload} />
        </div>
      )}
    </div>
  )
}

export default function Signatures() {
  return (
    <div className="f-sec">
      <div className="sec-lbl">Signatures</div>
      <div className="sigs-grid">
        <SigPad label="Yours" sigKey="freelancer" />
        <SigPad label="Client" sigKey="client" />
      </div>
    </div>
  )
}
