import { Link } from 'react-router-dom'
import logo_header from '../assets/logo-header.webp'
import { useState } from 'react'
import { useIntent } from '../intent'

export default function Header() {
  const { setIntent } = useIntent()
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="site-head">
        <div className="wrap head-in">
          <Link className="brand" to="/" aria-label="EVOutreach home"><img className="brand-logo" src={logo_header} alt="EVOutreach. Clean energy. Electric future." width="212" height="60" /></Link>
          <button className="menu-btn" id="menuBtn" aria-expanded={open} onClick={() => setOpen((o) => !o)} aria-controls="mainNav" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
  <path d="M4 7h16M4 12h16M4 17h16" />
</svg></button>
          <nav className={"main" + (open ? " open" : "")} id="mainNav" aria-label="Primary" onClick={(e) => { if (e.target.closest("a")) setOpen(false) }}>
            <Link className="flag" to="/location-for-ev-charger">Location for EV Charger</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/services">Services</Link>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/blogs">Blogs</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link className="btn btn-primary head-cta" to="/contact" data-intent="site" onClick={() => setIntent("site")}>Submit a Location</Link>
          </nav>
        </div>
      </header>
    </>
  )
}
