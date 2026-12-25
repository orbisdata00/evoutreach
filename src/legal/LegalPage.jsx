import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BRAND_LINE, DATE_PLACEHOLDERS, POLICY_DATES, TAKES_ONLINE_PAYMENTS } from './company'
import { POLICIES, POLICY_BLOCKS, POLICY_MENTIONS, policyHref, policyPath } from './policies'

const EMAIL = '[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)+'
const SITE = 'https://www\\.evoutreach\\.com'

// Renders a run of source text, turning email addresses into mailto links and mentions of
// another policy into links to its page. The words themselves are never changed.
export function Rich({ text, slug }) {
  const mentions = POLICY_MENTIONS.filter(([, s]) => s !== slug)
  const names = mentions.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp('(' + [EMAIL, SITE, ...names].join('|') + ')', 'g')
  const out = []
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const t = m[0]
    const mention = mentions.find(([n]) => n === t)
    if (mention) out.push(<Link key={m.index} to={policyHref(mention[1])}>{t}</Link>)
    else if (t.includes('@')) out.push(<a key={m.index} href={'mailto:' + t}>{t}</a>)
    else out.push(<a key={m.index} href={t}>{t}</a>)
    last = m.index + t.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

// Table-of-contents links scroll with JavaScript: the URL hash belongs to the router.
function scrollToSection(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (!el) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  el.focus({ preventScroll: true })
}

export function PolicyDates({ slug }) {
  const dates = POLICY_DATES[slug]
  if (!dates) return null
  return (
    <p className="legal-dates">
      Effective Date: {dates.effective || DATE_PLACEHOLDERS.effective}<br />
      Last Updated: {dates.updated || DATE_PLACEHOLDERS.updated}
    </p>
  )
}

export function PaymentNotice({ slug }) {
  if (slug !== 'cancellation-refund-policy' || TAKES_ONLINE_PAYMENTS) return null
  return <p className="legal-notice" role="note">Not currently applicable – no online payment facility.</p>
}

const DESKTOP = '(min-width: 960px)'

function Toc({ items, path }) {
  const [desktop, setDesktop] = useState(() => matchMedia(DESKTOP).matches)
  const [open, setOpen] = useState(desktop)
  useEffect(() => {
    const mq = matchMedia(DESKTOP)
    const on = () => { setDesktop(mq.matches); setOpen(mq.matches) }
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return (
    <nav className="toc" aria-label="On this page">
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary onClick={(e) => { if (desktop) e.preventDefault() }} tabIndex={desktop ? -1 : 0}>On this page</summary>
        <ol>
          {items.map((h) => (
            <li key={h.id}>
              <a href={'#' + path} onClick={(e) => { scrollToSection(e, h.id); if (!desktop) setOpen(false) }}>{h.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  )
}

// `level` is the heading level for the policy's own section headings (h2 on a policy's own page,
// h3 inside the combined page); `idPrefix` keeps heading ids unique when policies share a page.
export function Block({ b, slug, level = 2, idPrefix = '' }) {
  switch (b.type) {
    case 'h': {
      const H = 'h' + level
      return <H id={idPrefix + b.id} tabIndex={-1}>{b.text}</H>
    }
    case 'ul':
      return <ul>{b.items.map((t, i) => <li key={i}><Rich text={t} slug={slug} /></li>)}</ul>
    case 'ol':
      return <ol start={b.start}>{b.items.map((t, i) => <li key={i}><Rich text={t} slug={slug} /></li>)}</ol>
    default:
      return <p>{b.lines.map((l, i) => <Fragment key={i}>{i > 0 && <br />}<Rich text={l} slug={slug} /></Fragment>)}</p>
  }
}

export default function LegalPage({ slug }) {
  const policy = POLICIES.find((p) => p.slug === slug)
  const blocks = POLICY_BLOCKS[slug]
  const path = policyPath(slug)
  const headings = blocks.filter((b) => b.type === 'h')
  const hasToc = headings.some((h) => h.numbered)
  const related = POLICIES.filter((p) => p.group === policy.group && p.slug !== slug)

  return (
    <main id="top" className="legal-page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/legal">Legal &amp; Compliance</Link></li>
            <li><span aria-current="page">{policy.title}</span></li>
          </ol>
        </nav>
        <header className="legal-head">
          <h1>{policy.title}</h1>
          <p className="legal-brand">{BRAND_LINE}</p>
          <PolicyDates slug={slug} />
        </header>
        <PaymentNotice slug={slug} />
        <div className={'legal-grid' + (hasToc ? '' : ' no-toc')}>
          {hasToc && <Toc items={headings} path={path} />}
          <article className="legal-body">
            {blocks.map((b, i) => <Block key={i} b={b} slug={slug} />)}
          </article>
        </div>
        <nav className="legal-related" aria-labelledby="related-title">
          <h2 id="related-title">{related.length ? 'More in ' + policy.group : 'Legal & Compliance'}</h2>
          <ul>
            {related.map((p) => <li key={p.slug}><Link to={policyHref(p.slug)}>{p.title}</Link></li>)}
            <li><Link to="/legal">All legal &amp; compliance pages</Link></li>
          </ul>
        </nav>
      </div>
    </main>
  )
}
