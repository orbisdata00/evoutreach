import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Every page opens at the top; the browser should not restore an old scroll position on refresh.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// StrictMode is intentionally not used to keep route rendering predictable.
createRoot(document.getElementById('root')).render(<App />)
