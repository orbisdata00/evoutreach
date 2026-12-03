
export default function Market() {
  return (
    <>
      {/* MARKET */}
      <section id="market">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">India market snapshot</p>
            <h2>A market moving from adoption to ecosystem build-out.</h2>
            <p className="lead">EV adoption is growing across two-wheelers, three-wheelers, passenger, fleet and commercial vehicles. Charging has to follow demand, site by site.</p>
          </div>
          <div className="market">
            <div className="chart">
              <h3>India EV sales, lakh units</h3>
              <div className="bars-h" role="img" aria-label="Bar chart: FY24 16.8 lakh, FY25 19.5 lakh, FY26 26.59 lakh EV units">
                <div className="bar-row">
                  <span className="lab">FY24</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ '--w': "56%" }}>
                      <b>16.8</b>
                    </div>
                  </div>
                </div>
                <div className="bar-row">
                  <span className="lab">FY25</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ '--w': "65%" }}>
                      <b>19.5</b>
                    </div>
                  </div>
                </div>
                <div className="bar-row hi">
                  <span className="lab">FY26</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ '--w': "88.6%" }}>
                      <b>26.59</b>
                    </div>
                  </div>
                </div>
              </div>
              <div className="axis" aria-hidden="true">
                <span>0</span>
                <span>10</span>
                <span>20</span>
                <span>30</span>
              </div>
              <p className="src">Source: IBEF, May 2026. Rounded industry totals; definitions and revisions may differ.</p>
            </div>
            <div className="stats">
              <div className="stat">
                <div className="n">
                  26.59 lakh
                  <small>FY26 EV sales</small>
                </div>
                <p>8.62% share of total automotive sales. IBEF, May 2026.</p>
              </div>
              <div className="stat">
                <div className="n">
                  52,718
                  <small>public charging stations</small>
                </div>
                <p>Reported by July 2026. PIB / BHEL, Aug 2026.</p>
              </div>
              <div className="stat">
                <div className="n" style={{ fontSize: "1.25rem" }}>
                  Policy signal
                </div>
                <p>PM E-DRIVE and state policies support ecosystem development. Scheme eligibility and deadlines are checked per project.</p>
              </div>
            </div>
          </div>
          <div className="belief">
            <span className="eyebrow">Our central belief</span>
            <blockquote>The right charger starts with the right location, and succeeds when demand, power, capital and operations align.</blockquote>
          </div>
        </div>
      </section>
    </>
  )
}
