import { useEffect, useLayoutEffect } from 'react'
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { IntentProvider } from './intent'
import { ROUTES } from './pages/pages'
import Header from './components/Header'
import Footer from './components/Footer'
import { ConsentProvider } from './consent/ConsentContext'
import { CookieBanner, CookiePanel } from './consent/CookieConsent'

const PAGE_DESCRIPTIONS = {
  '/': 'EVOutreach connects capital, infrastructure and mobility to identify, evaluate and develop better EV charging opportunities across India.',
  '/location-for-ev-charger': 'Discover location intelligence, feasibility insights and ecosystem support for EV charging infrastructure.',
  '/solutions': 'Explore EVOutreach solutions for EV charging location, infrastructure development and ecosystem growth.',
  '/services': 'EVOutreach services for market entry, sales enablement, partnerships and EV infrastructure growth.',
  '/how-it-works': 'Learn how EVOutreach identifies opportunities, coordinates stakeholders and enables EV infrastructure deployment.',
  '/insights': 'Explore market insights and perspectives on EV charging, mobility infrastructure and clean energy growth.',
  '/blogs': 'Read EVOutreach articles on EV charging infrastructure, location intelligence, growth partnerships and investment opportunities.',
  '/about': 'Learn about EVOutreach, an independent growth and aggregation partner for the EV mobility ecosystem.',
  '/contact': 'Contact EVOutreach to submit a location or explore EV charging, infrastructure and partnership opportunities.'
}

function setMetaTag(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function Shell() {
  const { pathname } = useLocation()
  const current = ROUTES.find((r) => r.path === pathname)

  // New page: start at the top before the browser paints (no visible scroll, even with
  // the stylesheet's smooth scrolling).
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  // Update the tab title and social metadata.
  useEffect(() => {
    const title = current?.title || 'EVOutreach'
    const description = current?.description || PAGE_DESCRIPTIONS[pathname] || PAGE_DESCRIPTIONS['/']
    document.title = title
    setMetaTag('name', 'description', description)
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:url', window.location.href)
    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', description)
  }, [pathname, current])

  // Skip link: moves focus to the page's main content without touching the router's hash.
  const skip = (e) => {
    e.preventDefault()
    const main = document.querySelector('main')
    if (!main) return
    main.setAttribute('tabindex', '-1')
    main.focus()
  }

  return (
    <>
      <a className="skip-link" href={'#' + pathname} onClick={skip}>Skip to main content</a>
      <CookieBanner />
      <Header />
      <Routes>
        {ROUTES.map(({ path, element: Page }) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <CookiePanel />
    </>
  )
}

export default function App() {
  return (
    <IntentProvider>
      <ConsentProvider>
        <HashRouter>
          <Shell />
        </HashRouter>
      </ConsentProvider>
    </IntentProvider>
  )
}
