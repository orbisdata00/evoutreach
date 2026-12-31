import { Link } from 'react-router-dom'
import { useIntent } from '../intent'

export default function Solutions() {
  const { setIntent } = useIntent()
  return (
    <>
      {/* SOLUTIONS */}
      <div className="alt band" id="solutions">
        <section className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Solutions · who we serve</p>
            <h2>One ecosystem. Different reasons to engage.</h2>
            <p className="lead">EVOutreach creates a coordinated interface between asset owners, capital, demand and delivery capability.</p>
          </div>
          <div className="grid g3">
            <Link className="card link" to="/submit-location" data-intent="invest" onClick={() => setIntent("invest")}><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M3 17l6-6 4 4 8-8" />
  <path d="M15 7h6v6" />
</svg></span><h3>Investors &amp; asset owners</h3><p>Evaluate locations, compare opportunities and structure a route to deployment.</p></Link>
            <Link className="card link" to="/submit-location" data-intent="site" onClick={() => setIntent("site")}><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M3 21V9l9-6 9 6v12" />
  <path d="M9 21v-7h6v7" />
</svg></span><h3>Landowners &amp; property owners</h3><p>Understand site potential and explore lease, revenue-share or partnership options.</p></Link>
            <Link className="card link" to="/submit-location" data-intent="supply" onClick={() => setIntent("supply")}><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <rect x="6" y="3" width="9" height="18" rx="2" />
  <path d="M15 8h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3" />
</svg></span><h3>CPOs &amp; charger OEMs</h3><p>Source qualified sites, reach B2B customers and expand partner networks.</p></Link>
            <Link className="card link" to="/submit-location" data-intent="fleet" onClick={() => setIntent("fleet")}><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M2 7h12v9H2zM14 10h4l3 3v3h-7" />
  <circle cx="7" cy="17.5" r="1.8" />
  <circle cx="17" cy="17.5" r="1.8" />
</svg></span><h3>Fleet &amp; logistics operators</h3><p>Plan depot, route and destination charging around operational needs.</p></Link>
            <Link className="card link" to="/submit-location" data-intent="find" onClick={() => setIntent("find")}><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5v12M8 8h2M8 12h2M8 16h2M3 21h18" />
</svg></span><h3>Corporates &amp; institutions</h3><p>Assess workplace, customer, employee and fleet charging requirements.</p></Link>
            <Link className="card link" to="/submit-location" data-intent="deliver" onClick={() => setIntent("deliver")}><span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z" />
</svg></span><h3>EPC, DISCOM &amp; energy partners</h3><p>Engage on project requirements, power readiness, execution and operations.</p></Link>
          </div>
        </section>
      </div>
    </>
  )
}
