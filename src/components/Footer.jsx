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
                <li><a href="#product">Location for EV Charger</a></li>
                <li><a href="#solutions">Solutions</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#how">How it works</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#insights">Insights</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><span className="mono" style={{ fontSize: ".85rem", color: "var(--on-band-muted)" }}>evoutreach.com</span></li>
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
