import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserList from './UserList.jsx'
import MovieList from './MovieList.jsx'
import WorldWeather from './WorldWeather.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WorldWeather />
  </StrictMode>,
)
