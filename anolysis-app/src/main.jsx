import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactTest from './ReactTest.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactTest />
  </StrictMode>,
)
