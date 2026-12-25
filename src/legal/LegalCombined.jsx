import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BRAND_LINE } from './company'
import { COMBINED, POLICIES, POLICY_BLOCKS, policyPath } from './policies'
import { Block, PaymentNotice, PolicyDates } from './LegalPage'

const SECTIONS = POLICIES.filter((p) => p.combined)
const OTHERS = POLICIES.filter((p) => !p.combined)

// One page for the disclaimers, commercial notices and corporate disclosure. A sticky bar at the
// top jumps to each section. Jumps use JavaScript because the URL hash belongs to the router;
// ?section=<slug> in the address opens the page at that section (old policy URLs redirect here).
export default function LegalCombined() {
  const { search } = useLocation()
  const requested = new URLSearchParams(search).get('section')
  const navRef = useRef(null)
  const [active, setActive] = useState(SECTIONS[0].slug)

  const goTo = useCallback((slug, smooth) => {
    const el = document.getElementById(slug)
    if (!el || !navRef.current) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = el.getBoundingClientRect().top + window.scrollY - navRef.current.offsetHeight - 12
    window.scrollTo({ top, behavior: smooth && !reduce ? 'smooth' : 'instant' })
    el.querySelector('h2').focus({ preventScroll: true })
    setActive(slug)
  }, [])

  // Runs after the app's scroll-to-top, so a requested section wins.
  useEffect(() => { if (requested) goTo(requested, false) }, [requested, goTo])

  // Highlight the section being read.
  useEffect(() => {
    const onScroll = () => {
      const line = (navRef.current ? navRef.current.offsetHeight : 0) + 40
      let current = SECTIONS[0].slug
      for (const s of SECTIONS) {
        const el = document.getElementById(s.slug)
        if (el && el.getBoundingClientRect().top <= line) current = s.slug
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        // At the very bottom, the last sections can't reach the line: pick the last one on screen.
        const visible = SECTIONS.filter((s) => document.getElementById(s.slug).getBoundingClientRect().top < window.innerHeight)
        if (visible.length) current = visible[visible.length - 1].slug
      }
      setActive((a) => (a === current ? a : current))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Keep the highlighted link in view when the bar scrolls sideways on small screens.
  useEffect(() => {
    const list = navRef.current && navRef.current.querySelector('ul')
    const link = list && list.querySelector('[aria-current="true"]')
    if (link && list.scrollWidth > list.clientWidth) list.scrollTo({ left: link.offsetLeft - 16, behavior: 'smooth' })
  }, [active])

  return (
    <main id="top" className="legal-page combined-page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/legal">Legal &amp; Compliance</Link></li>
            <li><span aria-current="page">{COMBINED.title}</span></li>
          </ol>
        </nav>
        <header className="legal-head">
          <h1>{COMBINED.title}</h1>
          <p className="legal-brand">{BRAND_LINE}</p>
        </header>
      </div>

      <nav className="section-bar band" aria-label="Sections on this page" ref={navRef}>
        <ul className="wrap">
          {SECTIONS.map((p) => (
            <li key={p.slug}>
              <a href={'#' + COMBINED.path} aria-current={active === p.slug ? 'true' : undefined}
                onClick={(e) => { e.preventDefault(); goTo(p.slug, true) }}>{p.navLabel}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap">
        {SECTIONS.map((p) => (
          <section key={p.slug} id={p.slug} className="combined-section" aria-labelledby={p.slug + '-title'}>
            <h2 id={p.slug + '-title'} tabIndex={-1}>{p.title}</h2>
            <PolicyDates slug={p.slug} />
            <PaymentNotice slug={p.slug} />
            <div className="legal-body">
              {POLICY_BLOCKS[p.slug].map((b, i) => <Block key={i} b={b} slug={p.slug} level={3} idPrefix={p.slug + '-'} />)}
            </div>
          </section>
        ))}

        <nav className="legal-related" aria-labelledby="related-title">
          <h2 id="related-title">Other legal pages</h2>
          <ul>
            {OTHERS.map((p) => <li key={p.slug}><Link to={policyPath(p.slug)}>{p.title}</Link></li>)}
            <li><Link to="/legal">All legal &amp; compliance pages</Link></li>
          </ul>
        </nav>
      </div>
    </main>
  )
}
