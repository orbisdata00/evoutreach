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
                <li><a className="mono" href="tel:+919711151358" style={{ fontSize: ".85rem" }}>+91 9711151358</a></li>
                <li><a className="mono" href="mailto:evoutreach.tbo@gmail.com" style={{ fontSize: ".85rem", overflowWrap: "anywhere" }}>evoutreach.tbo@gmail.com</a></li>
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
            <p>© 2026 Auxilio Ventures Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
