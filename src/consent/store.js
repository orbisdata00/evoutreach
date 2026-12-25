import { OPTIONAL_KEYS, SERVICES } from './services'

const KEY = 'evo_consent'
// Bump when categories or services change in a way that needs a fresh choice.
export const CONSENT_VERSION = 1

export function readConsent() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    if (v && v.version === CONSENT_VERSION && v.prefs) return v
  } catch { /* unavailable or malformed: treat as no choice */ }
  return null
}

export function writeConsent(prefs) {
  const clean = Object.fromEntries(OPTIONAL_KEYS.map((k) => [k, prefs[k] === true]))
  const record = { version: CONSENT_VERSION, savedAt: new Date().toISOString(), prefs: clean }
  try { localStorage.setItem(KEY, JSON.stringify(record)) } catch { /* private mode: choice lasts this visit */ }
  return record
}

export const allOff = () => Object.fromEntries(OPTIONAL_KEYS.map((k) => [k, false]))
export const allOn = () => Object.fromEntries(OPTIONAL_KEYS.map((k) => [k, true]))

// ---- loading and unloading optional services ----
const loaded = new Set()

function deleteCookie(name) {
  const host = location.hostname
  const parts = host.split('.')
  const domains = ['']
  for (let i = 0; i < parts.length - 1; i++) domains.push('; domain=.' + parts.slice(i).join('.'))
  const paths = ['/', location.pathname]
  for (const d of domains) for (const p of paths) {
    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=' + p + d
  }
}

function clearCookies(patterns) {
  if (!patterns || !patterns.length) return
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter(Boolean).forEach((name) => {
    if (patterns.some((p) => (p instanceof RegExp ? p.test(name) : p === name))) deleteCookie(name)
  })
}

// Loads services whose category is allowed. If a category that had loaded services is withdrawn,
// clears their cookies and reloads the page, because a script that has already run cannot be
// fully stopped in place.
export function applyConsent(prefs) {
  let reload = false
  for (const s of SERVICES) {
    const allowed = prefs && prefs[s.category] === true
    if (allowed && !loaded.has(s.id)) {
      ;(s.scripts || []).forEach((src) => {
        const el = document.createElement('script')
        el.src = src
        el.async = true
        el.dataset.consentService = s.id
        document.head.appendChild(el)
      })
      if (s.init) s.init()
      loaded.add(s.id)
    } else if (!allowed) {
      clearCookies(s.cookies)
      if (loaded.has(s.id)) {
        document.querySelectorAll('script[data-consent-service="' + s.id + '"]').forEach((el) => el.remove())
        loaded.delete(s.id)
        reload = true
      }
    }
  }
  if (reload) location.reload()
}
