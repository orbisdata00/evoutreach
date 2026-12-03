import { Link } from 'react-router-dom'
import emblem from '../assets/emblem.webp'
import { useIntent } from '../intent'

export default function Flagship() {
  const { setIntent } = useIntent()
  return (
    <>
      {/* FLAGSHIP PRODUCT */}
      <div className="flagship band" id="product">
        <section className="wrap">
          <div className="flag-head">
            <div className="emblem">
              <img src={emblem} alt="Location for EV Charger logo" width="190" height="190" />
            </div>
            <div>
              <p className="eyebrow">Flagship product</p>
              <h2>Location <span>for EV Charger</span></h2>
              <p className="lead">A location intelligence platform that helps investors, property owners, charging operators and businesses identify and assess potential EV charging locations. Find. Evaluate. Match. Build.</p>
              <span className="badge">Product in development</span>
            </div>
          </div>
          <div className="flag-grid">
            <div className="steps4">
              <div className="s4">
                <span className="k">DISCOVER</span>
                <h3>Map and shortlist</h3>
                <p>Search by geography, corridor, city, catchment and site type.</p>
              </div>
              <div className="s4">
                <span className="k">ASSESS</span>
                <h3>Screen the site</h3>
                <p>Demand, grid readiness and competition, with source and date shown.</p>
              </div>
              <div className="s4">
                <span className="k">MATCH</span>
                <h3>Connect the right parties</h3>
                <p>Viable sites meet investors and operators whose requirements fit.</p>
              </div>
              <div className="s4">
                <span className="k">ACTIVATE</span>
                <h3>Move into execution</h3>
                <p>Qualified opportunities go to feasibility and project delivery.</p>
              </div>
            </div>
            <div className="score">
              <h3>How a site score is built</h3>
              <div className="sc-row">
                <span>Demand potential</span>
                <div className="t">
                  <i style={{ '--w': "100%" }} />
                </div>
                <b>25%</b>
              </div>
              <div className="sc-row">
                <span>Power readiness</span>
                <div className="t">
                  <i style={{ '--w': "80%" }} />
                </div>
                <b>20%</b>
              </div>
              <div className="sc-row">
                <span>Access &amp; dwell</span>
                <div className="t">
                  <i style={{ '--w': "60%" }} />
                </div>
                <b>15%</b>
              </div>
              <div className="sc-row">
                <span>Competition gap</span>
                <div className="t">
                  <i style={{ '--w': "60%" }} />
                </div>
                <b>15%</b>
              </div>
              <div className="sc-row">
                <span>Site economics</span>
                <div className="t">
                  <i style={{ '--w': "60%" }} />
                </div>
                <b>15%</b>
              </div>
              <div className="sc-row">
                <span>Execution risk</span>
                <div className="t">
                  <i style={{ '--w': "40%" }} />
                </div>
                <b>10%</b>
              </div>
              <p className="src">Illustrative weights for product design. To be calibrated with pilot data and expert review before use as a validated score.</p>
            </div>
          </div>
          <div className="outputs">
            <div className="out">
              <h3>Site score</h3>
              <p>An explainable score with factor-level evidence and a confidence grade.</p>
            </div>
            <div className="out">
              <h3>Risk flags</h3>
              <p>Grid constraints, competing supply, access limits, tenure or approval dependencies.</p>
            </div>
            <div className="out">
              <h3>Match</h3>
              <p>Recommended use case, charger class and potential investor or operator fit.</p>
            </div>
          </div>
          <div className="modules" aria-label="Platform modules">
            <span>Map &amp; discovery</span>
            <span>Location profile</span>
            <span>Demand signals</span>
            <span>Charging landscape</span>
            <span>Power &amp; feasibility</span>
            <span>Site score &amp; match</span>
          </div>
          <div className="flag-cta on-band">
            <p>The ambition: move beyond a charger map to an investment-grade location intelligence workflow.</p>
            <div className="cta-row">
              <Link className="btn btn-primary" to="/contact" data-intent="site" onClick={() => setIntent("site")}>Submit a location</Link>
              <Link className="btn btn-ghost" to="/contact" data-intent="find" onClick={() => setIntent("find")}>Request early access</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
