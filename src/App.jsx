import React, { useState } from 'react'
import { InvoiceProvider } from './context/InvoiceContext.jsx'
import Landing from './components/Landing/Landing.jsx'
import BuilderLayout from './components/Builder/BuilderLayout.jsx'

export default function App() {
  const [view, setView] = useState('landing') // 'landing' | 'builder'

  return (
    <InvoiceProvider>
      {view === 'landing' ? (
        <Landing onStart={() => setView('builder')} />
      ) : (
        <BuilderLayout onBack={() => setView('landing')} />
      )}
    </InvoiceProvider>
  )
}
