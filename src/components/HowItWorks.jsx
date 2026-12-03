
export default function HowItWorks() {
  return (
    <>
      {/* HOW IT WORKS */}
      <div className="alt band" id="how">
        <section className="wrap">
          <div className="sec-head">
            <p className="eyebrow">How it works</p>
            <h2>From location discovery to a commissioned and productive asset.</h2>
            <p className="lead">A stage-gate process makes responsibilities, decisions and dependencies visible at every step.</p>
          </div>
          <ol className="process" style={{ listStyle: "none", margin: "0", padding: "0" }}>
            <li className="pstep"><span className="dot">01</span><h3>Discover</h3><p>Define use case, geography and objective.</p></li>
            <li className="pstep"><span className="dot">02</span><h3>Screen</h3><p>Assess location, demand, grid and competition.</p></li>
            <li className="pstep"><span className="dot">03</span><h3>Structure</h3><p>Confirm commercial model, partners and KPIs.</p></li>
            <li className="pstep"><span className="dot">04</span><h3>Mobilise</h3><p>Coordinate approvals, OEM, EPC and power.</p></li>
            <li className="pstep"><span className="dot">05</span><h3>Deploy</h3><p>Support commissioning and launch readiness.</p></li>
            <li className="pstep"><span className="dot">06</span><h3>Optimise</h3><p>Track uptime, utilisation, kWh and revenue.</p></li>
          </ol>
        </section>
      </div>
    </>
  )
}
