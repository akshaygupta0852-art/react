import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Auth from './context/Auth.jsx'

createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
    <Auth>
      <App />
    </Auth>
  // </React.StrictMode>
)
