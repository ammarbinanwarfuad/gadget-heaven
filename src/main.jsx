import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'
import { GadgetProvider } from './context/GadgetContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <GadgetProvider>
          <App />
          <Toaster position="top-center" />
        </GadgetProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
