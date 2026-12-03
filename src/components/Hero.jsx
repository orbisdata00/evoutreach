import { Link } from 'react-router-dom'
import { useIntent } from '../intent'

export default function Hero() {
  const { setIntent } = useIntent()
  return (
    <>
      {/* HERO */}
      <div className="hero band">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">India's EV infrastructure ecosystem</p>
              <h1>The right location <em>changes everything.</em></h1>
              <p className="lead">Discover, evaluate and develop better EV charging opportunities with location intelligence and an ecosystem of execution partners.</p>
              <div className="cta-row on-band">
                <Link className="btn btn-primary" to="/location-for-ev-charger">Explore Location for EV Charger <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M3 8h10M9 4l4 4-4 4" />
</svg></Link>
                <Link className="btn btn-ghost" to="/contact" data-intent="invest" onClick={() => setIntent("invest")}>Partner with EVOutreach</Link>
              </div>
              <p className="hero-meta">Connecting Capital. Infrastructure. Mobility.</p>
            </div>
            <figure className="map-card" style={{ margin: "0" }} aria-label="Concept preview of a charging site profile on a map">
              <svg className="map" viewBox="0 0 520 470" role="img" aria-label="Stylised map with charging location pins">
                <defs>
                  <linearGradient id="hw" x1="0" x2="1">
                    <stop offset="0" stopColor="#3DAE4F" />
                    <stop offset="1" stopColor="#8AD23C" />
                  </linearGradient>
                  <radialGradient id="glow">
                    <stop offset="0" stopColor="#3DAE4F" stopOpacity=".55" />
                    <stop offset="1" stopColor="#3DAE4F" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="520" height="470" fill="#082238" />
                <g fill="#0E3150" stroke="#1A4768" strokeWidth="1">
                  <rect x="24" y="70" width="86" height="64" rx="6" />
                  <rect x="124" y="70" width="70" height="40" rx="6" />
                  <rect x="24" y="150" width="60" height="78" rx="6" />
                  <rect x="98" y="132" width="96" height="96" rx="6" />
                  <rect x="214" y="60" width="80" height="58" rx="6" />
                  <rect x="214" y="136" width="64" height="92" rx="6" />
                  <rect x="312" y="60" width="90" height="72" rx="6" />
                  <rect x="420" y="70" width="80" height="62" rx="6" />
                  <rect x="300" y="150" width="74" height="78" rx="6" />
                  <rect x="392" y="150" width="108" height="78" rx="6" />
                  <rect x="30" y="250" width="100" height="70" rx="6" />
                  <rect x="146" y="250" width="86" height="70" rx="6" />
                  <rect x="260" y="250" width="70" height="110" rx="6" />
                  <rect x="350" y="250" width="150" height="56" rx="6" />
                  <rect x="30" y="338" width="130" height="56" rx="6" />
                  <rect x="350" y="324" width="70" height="70" rx="6" />
                </g>
                <path d="M-10 236 C 90 232, 150 246, 240 240 S 420 214, 540 226" fill="none" stroke="#245782" strokeWidth="16" />
                <path d="M200 -10 C 206 80, 196 150, 214 236 S 236 380, 250 480" fill="none" stroke="#245782" strokeWidth="12" />
                <path d="M-10 410 C 100 360, 180 300, 262 262 S 430 190, 540 120" fill="none" stroke="url(#hw)" strokeWidth="7" strokeLinecap="round" opacity=".9" />
                <path d="M-10 410 C 100 360, 180 300, 262 262 S 430 190, 540 120" fill="none" stroke="#082238" strokeWidth="1.5" strokeDasharray="9 11" />
                <circle cx="262" cy="262" r="70" fill="url(#glow)" />
                <g id="pins">
                  <g transform="translate(118 188)">
                    <path d="M0 0C-9-11-13-16-13-22a13 13 0 1 1 26 0c0 6-4 11-13 22z" fill="#7FA0BC" />
                    <circle cy="-22" r="4.5" fill="#fff" />
                  </g>
                  <g transform="translate(396 112)">
                    <path d="M0 0C-9-11-13-16-13-22a13 13 0 1 1 26 0c0 6-4 11-13 22z" fill="#7FA0BC" />
                    <circle cy="-22" r="4.5" fill="#fff" />
                  </g>
                  <g transform="translate(92 366)">
                    <path d="M0 0C-9-11-13-16-13-22a13 13 0 1 1 26 0c0 6-4 11-13 22z" fill="#7FA0BC" />
                    <circle cy="-22" r="4.5" fill="#fff" />
                  </g>
                  <g transform="translate(430 280)">
                    <path d="M0 0C-9-11-13-16-13-22a13 13 0 1 1 26 0c0 6-4 11-13 22z" fill="#7FA0BC" />
                    <circle cy="-22" r="4.5" fill="#fff" />
                  </g>
                  <g transform="translate(262 262)">
                    <path d="M0 0C-13-16-19-24-19-32a19 19 0 1 1 38 0c0 8-6 16-19 32z" fill="#3DAE4F" />
                    <circle cy="-32" r="8" fill="#fff" />
                    <path d="M1.5-38l-5 8h4l-1.5 8 6-9h-4z" fill="#1B7F32" />
                  </g>
                </g>
                <g fill="none" stroke="#3DAE4F" strokeWidth="1.5">
                  <ellipse cx="262" cy="263" rx="26" ry="9" opacity=".7" />
                  <ellipse cx="262" cy="263" rx="44" ry="15" opacity=".35" />
                </g>
              </svg>
              <span className="map-tag">Concept preview · product in development</span>
              <div className="profile">
                <div className="ring" style={{ '--p': "78" }}>
                  <span>78</span>
                </div>
                <div className="ttl">
                  Highway corridor site · sample profile
                </div>
                <div className="sub">
                  Illustrative score · confidence: medium · evidence dated on every factor
                </div>
                <div className="bars" aria-hidden="true">
                  <i style={{ '--v': "88%" }} />
                  <i style={{ '--v': "70%" }} />
                  <i style={{ '--v': "80%" }} />
                  <i style={{ '--v': "62%" }} />
                  <i style={{ '--v': "74%" }} />
                  <i style={{ '--v': "90%" }} />
                </div>
                <div className="bars-l" aria-hidden="true">
                  <span>Demand</span>
                  <span>Power</span>
                  <span>Access</span>
                  <span>Gap</span>
                  <span>Econ.</span>
                  <span>Risk</span>
                </div>
              </div>
            </figure>
          </div>
          <div className="pillars">
            <div className="pillar">
              <span className="k">INVEST</span>
              <h3>Find viable opportunities</h3>
              <p>Evaluate locations and compare options before capital is committed.</p>
            </div>
            <div className="pillar">
              <span className="k">BUILD</span>
              <h3>Coordinate deployment</h3>
              <p>Feasibility, power mapping, approvals and delivery partners in one line of sight.</p>
            </div>
            <div className="pillar">
              <span className="k">OPERATE</span>
              <h3>Improve utilisation</h3>
              <p>Fleet tie-ins, local activation and performance tracking after launch.</p>
            </div>
            <div className="pillar">
              <span className="k">CONNECT</span>
              <h3>Match ecosystem partners</h3>
              <p>Investors, landowners, fleets, operators, OEMs and energy partners.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
