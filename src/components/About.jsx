
export default function About() {
  return (
    <>
      {/* ABOUT */}
      <div className="alt band" id="about">
        <section className="wrap">
          <div className="about">
            <div className="copy">
              <p className="eyebrow">About EVOutreach</p>
              <h2>The growth, aggregation and location intelligence partner for India's electric mobility.</h2>
              <p className="lead">EVOutreach is an independent growth and aggregation partner, with location intelligence at the centre of decision-making. Location for EV Charger is the intelligence gateway into the wider ecosystem of Invest, Build, Operate and Connect.</p>
              <div className="hier" aria-label="Brand structure">
                <div className="nodes">
                  <span className="node">EVOutreach</span>
                  <span aria-hidden="true">→</span>
                  <span className="node f">Location for EV Charger</span>
                </div>
              </div>
            </div>
            <div className="principles">
              <div>
                <h3>Location first</h3>
                <p>The right charger starts with the right location. Everything else is built on that decision.</p>
              </div>
              <div>
                <h3>Evidence you can check</h3>
                <p>We disclose sources, freshness, confidence and limitations, and never present a charger as live without a reliable source.</p>
              </div>
              <div>
                <h3>Partner-led execution</h3>
                <p>Clear responsibility boundaries, with specialist partners delivering the technical, legal and electrical work.</p>
              </div>
              <div>
                <h3>Independent by design</h3>
                <p>A neutral view across operators, asset owners and technology providers.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
