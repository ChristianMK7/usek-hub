import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'
import App from './App'

// NEW: initialize theme ASAP
import { initTheme } from './theme'
initTheme()

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
