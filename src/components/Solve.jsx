
export default function Solve() {
  return (
    <>
      {/* WHAT WE SOLVE */}
      <section id="solve">
        <div className="wrap">
          <div className="solve">
            <div className="sec-head" style={{ margin: "0" }}>
              <p className="eyebrow">What we solve</p>
              <h2>EV infrastructure is a location, demand and execution business.</h2>
              <div className="scene-wrap">
                <svg className="scene" viewBox="0 0 520 330" role="img" aria-label="Illustration: a charging station connected to the grid, solar panels and a city">
                  <defs>
                    <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#EAF5E6" />
                      <stop offset="1" stopColor="#CBE5CB" />
                    </linearGradient>
                  </defs>
                  <rect width="520" height="330" fill="url(#sk)" />
                  <circle cx="408" cy="74" r="38" fill="#78C02A" opacity=".75" />
                  <circle cx="408" cy="74" r="24" fill="#78C02A" />
                  <g fill="#042544" opacity=".16">
                    <rect x="14" y="140" width="40" height="110" />
                    <rect x="60" y="110" width="34" height="140" />
                    <rect x="100" y="150" width="44" height="100" />
                    <rect x="150" y="124" width="30" height="126" />
                  </g>
                  <ellipse cx="420" cy="258" rx="190" ry="48" fill="#1B7F32" opacity=".35" />
                  <ellipse cx="110" cy="262" rx="170" ry="40" fill="#78C02A" opacity=".45" />
                  <g stroke="#042544" strokeWidth="3" fill="none" strokeLinecap="round">
                    <path d="M392 252l22-120 22 120M400 214h28M404 186h20M414 132v-14" />
                    <path d="M370 142l44-0 44 0" />
                  </g>
                  <path d="M300 150q60 28 112-18M458 132q40 24 74 0" stroke="#042544" strokeWidth="2" fill="none" opacity=".6" />
                  <rect x="0" y="250" width="520" height="80" fill="#042544" />
                  <path d="M0 292h520" stroke="#78C02A" strokeWidth="4" strokeDasharray="26 22" />
                  <g>
                    <rect x="228" y="118" width="54" height="134" rx="10" fill="#FFFFFF" />
                    <rect x="228" y="118" width="54" height="134" rx="10" fill="none" stroke="#042544" strokeWidth="4" />
                    <rect x="238" y="132" width="34" height="40" rx="5" fill="#042544" />
                    <path transform="translate(255 138) scale(1.5)" d="M0 0l-6 10h5l-2 9 9-12h-5l3-7z" fill="#78C02A" />
                    <rect x="238" y="184" width="34" height="8" rx="3" fill="#1B7F32" />
                    <rect x="238" y="200" width="34" height="8" rx="3" fill="#1B7F32" opacity=".5" />
                    <path d="M282 190q30 0 34 34t-26 30" stroke="#042544" strokeWidth="6" fill="none" strokeLinecap="round" />
                    <rect x="284" y="244" width="14" height="14" rx="3" fill="#042544" />
                  </g>
                  <g transform="translate(300 232)">
                    <path d="M0 40v-14q0-5 5-5h12l12-14h42l14 14h18q8 0 8 8v11z" fill="#1B7F32" />
                    <path d="M34 21l9-11h30l10 11z" fill="#FFFFFF" opacity=".9" />
                    <circle cx="26" cy="42" r="12" fill="#042544" />
                    <circle cx="26" cy="42" r="5" fill="#FFFFFF" />
                    <circle cx="106" cy="42" r="12" fill="#042544" />
                    <circle cx="106" cy="42" r="5" fill="#FFFFFF" />
                  </g>
                  <g transform="translate(34 188) skewX(-14)">
                    <rect width="150" height="58" rx="4" fill="#042544" />
                    <g stroke="#2E5F8E" strokeWidth="2">
                      <path d="M0 19.5h150M0 39h150M37.5 0v58M75 0v58M112.5 0v58" />
                    </g>
                  </g>
                  <path d="M60 246v6M150 246v6" stroke="#042544" strokeWidth="5" />
                  <g fill="#FFFFFF" stroke="#042544" strokeWidth="3">
                    <circle cx="212" cy="86" r="6" />
                  </g>
                  <g>
                    <rect x="180" y="62" width="64" height="26" rx="13" fill="#1B7F32" />
                    <path transform="translate(197 66) scale(.9)" d="M0 0l-6 10h5l-2 9 9-12h-5l3-7z" fill="#FFFFFF" />
                    <text x="212" y="80" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="700" fill="#FFFFFF">EV</text>
                  </g>
                </svg>
              </div>
            </div>
            <div className="solve-list">
              <div className="solve-item">
                <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
  <circle cx="12" cy="10" r="2.5" />
</svg></span>
                <div>
                  <h3>Location uncertainty</h3>
                  <p>The same charger gives very different results depending on where it is placed and what demand it serves.</p>
                </div>
              </div>
              <div className="solve-item">
                <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="6" cy="7" r="3" />
  <circle cx="18" cy="7" r="3" />
  <circle cx="12" cy="18" r="3" />
  <path d="M8.5 9l2 6M15.5 9l-2 6" />
</svg></span>
                <div>
                  <h3>Fragmented stakeholders</h3>
                  <p>Landowners, capital, fleets, operators and delivery partners work in separate conversations.</p>
                </div>
              </div>
              <div className="solve-item">
                <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M13 2L5 14h6l-1 8 8-12h-6z" />
</svg></span>
                <div>
                  <h3>Grid and site dependencies</h3>
                  <p>Feeder proximity, load availability and connection process decide timelines and cost.</p>
                </div>
              </div>
              <div className="solve-item">
                <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
</svg></span>
                <div>
                  <h3>Demand and utilisation</h3>
                  <p>Site strategy has to be segment-specific, not a one-size-fits-all charger rollout.</p>
                </div>
              </div>
              <div className="solve-item">
                <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M4 5h16M4 12h10M4 19h6" />
  <path d="M17 15l2 2 3-4" />
</svg></span>
                <div>
                  <h3>Deployment coordination</h3>
                  <p>Permits, civil works, procurement and commissioning need one accountable line of sight.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="factors">
            <p className="eyebrow" style={{ marginBottom: "20px" }}>What a location profile covers</p>
            <div className="grid g3">
              <div className="factor">
                <h3>Demand &amp; catchment</h3>
                <ul>
                  <li>Vehicle density</li>
                  <li>Fleet routes</li>
                  <li>Trip origins and destinations</li>
                  <li>Demand generators</li>
                </ul>
              </div>
              <div className="factor">
                <h3>Access &amp; dwell</h3>
                <ul>
                  <li>Road access</li>
                  <li>Visibility</li>
                  <li>Entry / exit</li>
                  <li>Parking</li>
                  <li>Dwell time</li>
                  <li>24×7 access</li>
                </ul>
              </div>
              <div className="factor">
                <h3>Power readiness</h3>
                <ul>
                  <li>Feeder proximity</li>
                  <li>Load availability</li>
                  <li>Transformer capacity</li>
                  <li>Tariff</li>
                  <li>Upgrade cost</li>
                </ul>
              </div>
              <div className="factor">
                <h3>Competitive context</h3>
                <ul>
                  <li>Existing chargers</li>
                  <li>Connector / power mix</li>
                  <li>Availability</li>
                  <li>Pricing</li>
                  <li>Service gaps</li>
                </ul>
              </div>
              <div className="factor">
                <h3>Site commercials</h3>
                <ul>
                  <li>Land ownership</li>
                  <li>Lease</li>
                  <li>Revenue share</li>
                  <li>Capex contribution</li>
                  <li>Tenure</li>
                </ul>
              </div>
              <div className="factor">
                <h3>Execution &amp; risk</h3>
                <ul>
                  <li>Permits</li>
                  <li>Civil works</li>
                  <li>Safety</li>
                  <li>Flooding</li>
                  <li>Security</li>
                  <li>O&amp;M access</li>
                </ul>
              </div>
            </div>
            <p className="factor-note">Location intelligence is the bridge between market potential and investment decision.</p>
          </div>
        </div>
      </section>
    </>
  )
}
