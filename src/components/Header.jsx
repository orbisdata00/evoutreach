import logo_mark from '../assets/logo-mark.webp'
import { useState } from 'react'
import { useIntent } from '../intent'

export default function Header() {
  const { setIntent } = useIntent()
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="site-head">
        <div className="wrap head-in">
          <a className="brand" href="#top" aria-label="EVOutreach home"><span className="mark"><img src={logo_mark} alt="" width="42" height="42" /></span><span className="brand-name"><b>EV</b>Outreach</span></a>
          <button className="menu-btn" id="menuBtn" aria-expanded={open} onClick={() => setOpen((o) => !o)} aria-controls="mainNav" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
  <path d="M4 7h16M4 12h16M4 17h16" />
</svg></button>
          <nav className={"main" + (open ? " open" : "")} id="mainNav" aria-label="Primary" onClick={(e) => { if (e.target.closest("a")) setOpen(false) }}>
            <a className="flag" href="#product">Location for EV Charger</a>
            <a href="#solutions">Solutions</a>
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#insights">Insights</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a className="btn btn-primary head-cta" href="#contact" data-intent="site" onClick={() => setIntent("site")}>Submit a Location</a>
          </nav>
        </div>
      </header>
    </>
  )
}
