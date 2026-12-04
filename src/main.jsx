import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// StrictMode is intentionally not used to keep route rendering predictable.
createRoot(document.getElementById('root')).render(<App />)
