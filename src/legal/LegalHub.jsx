import { Link } from 'react-router-dom'
import { HUB_LINE } from './company'
import { GROUPS, POLICIES, policyHref } from './policies'

export default function LegalHub() {
  return (
    <main id="top" className="legal-page">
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
        <div className="hub-groups">
          {GROUPS.map((g) => {
            const id = 'hub-' + g.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-')
            return (
              <section className="hub-group" key={g} aria-labelledby={id}>
                <h2 id={id}>{g}</h2>
                <ul>
                  {POLICIES.filter((p) => p.group === g).map((p) => (
                    <li key={p.slug}><Link to={policyHref(p.slug)}>{p.title}</Link></li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </main>
  )
}
