import { Link } from 'react-router-dom'
import { HUB_LINE } from './company'
import { COMBINED, GROUPS, POLICIES, policyHref } from './policies'

// The hub shows three groups of equal tiles. The disclaimers, commercial notices and corporate
// disclosure share one page, so they form one group that links to their sections on that page.
const SECTIONS = [
  { id: 'privacy', title: GROUPS[0], items: POLICIES.filter((p) => p.group === GROUPS[0]) },
  { id: 'terms', title: GROUPS[1], items: POLICIES.filter((p) => p.group === GROUPS[1]) },
  { id: 'notices', title: COMBINED.title, items: POLICIES.filter((p) => p.combined), all: COMBINED.path },
]

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

export default function LegalHub() {
  return (
    <main id="top" className="legal-page hub-page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><span aria-current="page">Legal &amp; Compliance</span></li>
          </ol>
        </nav>
        <header className="legal-head">
          <h1>Legal &amp; Compliance</h1>
          <p className="legal-brand">{HUB_LINE}</p>
        </header>
        {SECTIONS.map((s) => (
          <section className="hub-section" key={s.id} aria-labelledby={'hub-' + s.id}>
            <div className="hub-section-head">
              <h2 id={'hub-' + s.id}>{s.title}</h2>
              {s.all && <Link className="hub-all" to={s.all}>Read all on one page <Arrow /></Link>}
            </div>
            <ul className="hub-tiles">
              {s.items.map((p) => (
                <li key={p.slug}>
                  <Link className="hub-tile" to={policyHref(p.slug)}>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <span className="hub-tile-go" aria-hidden="true"><Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
