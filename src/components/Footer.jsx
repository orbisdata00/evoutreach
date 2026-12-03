import { Link } from 'react-router-dom'
import { SOCIAL } from '../social'
import logo_footer from '../assets/logo-footer.webp'

export default function Footer() {
  return (
    <>
      <footer className="band">
        <div className="wrap">
          <div className="foot">
            <div>
              <div className="logo-chip">
                <img src={logo_footer} alt="EVOutreach. Clean energy. Electric future." width="150" height="157" />
              </div>
              <p>Connecting Capital. Infrastructure. Mobility. The growth, aggregation and location intelligence partner for India's electric mobility ecosystem.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><Link to="/location-for-ev-charger">Location for EV Charger</Link></li>
                <li><Link to="/solutions">Solutions</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/how-it-works">How it works</Link></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><Link to="/insights">Insights</Link></li>
                <li><Link to="/blogs">Blogs</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><span className="mono" style={{ fontSize: ".85rem", color: "var(--on-band-muted)" }}>evoutreach.com</span></li>
              </ul>
            </div>
            <div>
              <h4>Follow us</h4>
              <ul className="social">
                {SOCIAL.map((x) => (
                  <li key={x.name}>
                    <a href={x.url} target="_blank" rel="noopener noreferrer" aria-label={'EVOutreach on ' + x.name}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" fill={x.stroke ? 'none' : 'currentColor'} stroke={x.stroke ? 'currentColor' : 'none'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={x.path} /></svg>
                      {x.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="legal">
            <p><b>Important.</b> EVOutreach does not guarantee site approvals, grid capacity, utilisation, project returns or deployment timelines. Technical, legal, electrical and regulatory work must be undertaken by appropriately qualified parties. Product data must disclose source, freshness, confidence and rights.</p>
            <p>Market figures: IBEF (May 2026) and PIB / BHEL (Aug 2026), rounded industry totals. Location for EV Charger is in development; previews on this site are concepts. © 2026 EVOutreach.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
