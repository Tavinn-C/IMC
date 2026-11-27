import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import IMC from './components/imc.tsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IMC />
  </StrictMode>,
)
