import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useConsent } from './ConsentContext'
import { CATEGORIES, NECESSARY_ITEMS, SERVICES } from './services'

// Wording that is not from the policy document (needs approval) is kept together here.
export const CONSENT_COPY = {
  bannerTitle: 'Cookie choices',
  bannerText: 'We use strictly necessary technologies to run this website. With your permission we would also use optional functional, analytics and advertising technologies. Optional technologies stay off unless you turn them on, and you can change your choice at any time through Cookie Settings at the bottom of every page.',
  panelTitle: 'Cookie preferences',
  panelIntro: 'Choose which optional technologies you allow. Strictly necessary technologies are always on because the website needs them to work.',
  noneInUse: 'None currently in use on this website.',
}

function focusMain() {
  const main = document.querySelector('main')
  if (!main) return
  main.setAttribute('tabindex', '-1')
  main.focus({ preventScroll: true })
}

// First-visit banner, shown as a bar at the bottom of the screen. It appears only once the site
// uses an optional service (SERVICES in services.js is not empty): until then there is nothing
// to consent to, and Cookie Settings in the footer still opens the preferences panel.
// Only a button press records a choice; scrolling or browsing does not.
export function CookieBanner() {
  const { decided, acceptAll, rejectAll, openPanel } = useConsent()
  const ref = useRef(null)
  const show = !decided && SERVICES.length > 0
  // Reserve space at the bottom of the page so the bar never hides the end of the content.
  useEffect(() => {
    const el = ref.current
    if (!show || !el) return
    const fit = () => { document.body.style.paddingBottom = el.offsetHeight + 'px' }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => { ro.disconnect(); document.body.style.paddingBottom = '' }
  }, [show])
  if (!show) return null
  const choose = (fn) => () => {
    const hadFocus = ref.current && ref.current.contains(document.activeElement)
    fn()
    if (hadFocus) setTimeout(focusMain, 0)
  }
  return (
    <section className="cc-banner" aria-labelledby="cc-title" ref={ref}>
      <div className="wrap cc-in">
        <div className="cc-text">
          <p className="cc-title" id="cc-title">{CONSENT_COPY.bannerTitle}</p>
          <p>{CONSENT_COPY.bannerText} <Link to="/legal/cookie-policy">Cookie Policy</Link></p>
        </div>
        <div className="cc-actions">
          <button type="button" className="cc-btn" onClick={choose(acceptAll)}>Accept All</button>
          <button type="button" className="cc-btn" onClick={choose(rejectAll)}>Reject Non-Essential</button>
          <button type="button" className="cc-btn" onClick={openPanel} aria-haspopup="dialog">Manage Preferences</button>
        </div>
      </div>
    </section>
  )
}

// Preferences panel (modal dialog), opened from the banner or from Cookie Settings in the footer.
export function CookiePanel() {
  const { prefs, panelOpen, closePanel, save, acceptAll, rejectAll } = useConsent()
  const dlg = useRef(null)
  const [draft, setDraft] = useState(prefs)

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (panelOpen && !d.open) { setDraft(prefs); d.showModal() }
    if (!panelOpen && d.open) d.close()
  }, [panelOpen, prefs])

  return (
    <dialog className="cc-panel" ref={dlg} aria-labelledby="cc-panel-title" onClose={closePanel}>
      <div className="cc-panel-head">
        <h2 id="cc-panel-title">{CONSENT_COPY.panelTitle}</h2>
        <button type="button" className="cc-x" onClick={closePanel} aria-label="Close without saving">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <p className="cc-intro">{CONSENT_COPY.panelIntro} <Link to="/legal/cookie-policy" onClick={closePanel}>Cookie Policy</Link></p>
      <ul className="cc-cats">
        {CATEGORIES.map((c) => {
          const id = 'cc-cat-' + c.key
          const items = c.required ? NECESSARY_ITEMS.map((i) => i.name + ': ' + i.purpose)
            : SERVICES.filter((s) => s.category === c.key).map((s) => s.name + ' (' + s.provider + ')')
          return (
            <li key={c.key} className="cc-cat">
              <div className="cc-cat-row">
                <label htmlFor={id} className="cc-cat-label">{c.label}</label>
                <input type="checkbox" role="switch" id={id} className="cc-switch"
                  checked={c.required ? true : draft[c.key] === true} disabled={c.required}
                  aria-describedby={id + '-d'}
                  onChange={(e) => setDraft((d) => ({ ...d, [c.key]: e.target.checked }))} />
              </div>
              <p id={id + '-d'}>{c.description}{c.required ? ' Always on.' : ''}</p>
              <p className="cc-uses">In use: {items.length ? items.join('; ') : CONSENT_COPY.noneInUse}</p>
            </li>
          )
        })}
      </ul>
      <div className="cc-actions">
        <button type="button" className="cc-btn" onClick={acceptAll}>Accept All</button>
        <button type="button" className="cc-btn" onClick={rejectAll}>Reject Non-Essential</button>
        <button type="button" className="cc-btn" onClick={() => save(draft)}>Save Preferences</button>
      </div>
    </dialog>
  )
}

// Wrap any third-party embed (map, video, social post) in this. Until its category is accepted
// it renders a placeholder and the embed's code never reaches the page.
export function ConsentGate({ category, service, children }) {
  const { prefs, allow, openPanel } = useConsent()
  if (prefs[category]) return children
  const cat = CATEGORIES.find((c) => c.key === category)
  return (
    <div className="cc-gate" role="group" aria-label={service + ' (blocked)'}>
      <p>This content is provided by {service} and stays blocked until you allow {cat ? cat.label : category} technologies.</p>
      <div className="cc-actions">
        <button type="button" className="cc-btn" onClick={() => allow(category)}>Allow and load</button>
        <button type="button" className="cc-btn" onClick={openPanel}>Cookie Settings</button>
      </div>
    </div>
  )
}
