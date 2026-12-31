import { Link } from 'react-router-dom'
import { SOCIAL } from '../social'
import logo_footer from '../assets/logo-footer.webp'
import { COMPANY } from '../legal/company'
import { COMBINED, POLICIES, policyPath } from '../legal/policies'
import { useConsent } from '../consent/ConsentContext'

export default function Footer() {
  const { openPanel } = useConsent()
  return (
    <>
      <footer className="band">
        <div className="wrap">
          <div className="foot">
            <div>
              <div className="logo-chip">
                <img src={logo_footer} alt="EVOutreach. Clean energy. Electric future." width="112" height="115" />
              </div>
              <p>Connecting Capital. Infrastructure. Mobility. The growth, aggregation and location intelligence partner for India's electric mobility ecosystem.</p>
            </div>
            <div>
              <h2>Explore</h2>
              <ul>
                <li><Link to="/location-for-ev-charger">Location for EV Charger</Link></li>
                <li><Link to="/solutions">Solutions</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/how-it-works">How it works</Link></li>
              </ul>
            </div>
            <div>
              <h2>Company</h2>
              <ul>
                <li><Link to="/blogs">Blogs</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
            </div>
            <div>
              <h2>Legal</h2>
              <ul className="foot-legal">
                <li><Link to="/legal">Legal &amp; Compliance</Link></li>
                {POLICIES.filter((p) => !p.combined).map((p) => (
                  <li key={p.slug}><Link to={policyPath(p.slug)}>{p.title}</Link></li>
                ))}
                <li><Link to={COMBINED.path}>{COMBINED.title}</Link></li>
                <li><button type="button" className="link-btn" onClick={openPanel} aria-haspopup="dialog">Cookie Settings</button></li>
              </ul>
            </div>
            <div className="foot-connect">
              <h2>Follow us</h2>
              <ul className="social">
                {SOCIAL.map((x) => (
                  <li key={x.name}>
                    <a href={x.url} target="_blank" rel="noopener noreferrer" aria-label={'EVOutreach on ' + x.name}>
                      {x.img
                        ? <img src={x.img} alt="" width="18" height="18" />
                        : <svg viewBox="0 0 24 24" aria-hidden="true" fill={x.stroke ? 'none' : 'currentColor'} stroke={x.stroke ? 'currentColor' : 'none'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={x.path} /></svg>}
                      {x.name}
                    </a>
                  </li>
                ))}
              </ul>
              <h2>Contact</h2>
              <ul>
                <li>Email: <a className="nowrap" href="mailto:evoutreach.tbo@gmail.com">evoutreach.tbo@gmail.com</a></li>
                <li>Phone: <a className="nowrap" href="tel:+919711151358">+91 9711151358</a></li>
              </ul>
            </div>
          </div>
          <div className="legal">
            <p>{COMPANY.brand} is a business brand operated by {COMPANY.legalName}.</p>
            <p>CIN: {COMPANY.cin} · Registered office: {COMPANY.registeredOffice}</p>
            <p>© 2026 Auxilio Ventures Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
