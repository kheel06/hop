import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Initialize theme class ASAP to avoid a flash on first paint.
const storedTheme = localStorage.getItem('theme')
if (storedTheme === 'dark' || storedTheme === 'light') {
  document.documentElement.classList.toggle('dark', storedTheme === 'dark')
} else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
  document.documentElement.classList.add('dark')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
