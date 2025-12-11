import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import RoutingBasic from './RoutingBasic.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RoutingBasic />
  </StrictMode>,
)
