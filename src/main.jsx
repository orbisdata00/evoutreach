import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// StrictMode is intentionally not used: initMotion() attaches DOM listeners once.
createRoot(document.getElementById('root')).render(<App />)
