import { useEffect } from 'react'
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { IntentProvider } from './intent'
import { initMotion } from './motion'
import { ROUTES } from './pages/pages'
import Header from './components/Header'
import Footer from './components/Footer'

function Shell() {
  const { pathname } = useLocation()
  const current = ROUTES.find((r) => r.path === pathname)

  // New page: back to top, update the tab title, then (re)attach the scroll effects.
  useEffect(() => {
    window.scrollTo(0, 0)
    if (current) document.title = current.title
    return initMotion()
  }, [pathname])

  return (
    <>
      <Header />
      <Routes>
        {ROUTES.map(({ path, element: Page }) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <IntentProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </IntentProvider>
  )
}
