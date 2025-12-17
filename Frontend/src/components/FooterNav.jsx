import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const FooterNav = () => {
  const loc = useLocation()
  return (
    <nav className="footer-nav" aria-label="Primary">
      <Link to="/" className={`nav-item ${loc.pathname === '/' ? 'active': ''}`}>Home</Link>
      <Link to="/reel" className={`nav-item ${loc.pathname === '/reel' ? 'active': ''}`}>Reel</Link>
  <Link to="/liked" className={`nav-item ${loc.pathname === '/liked' ? 'active': ''}`}>Liked</Link>
  <Link to="/saved" className={`nav-item ${loc.pathname === '/saved' ? 'active': ''}`}>Saved</Link>

  {/* login icon button */}
      <Link to="/user/login" className={`nav-item nav-icon ${loc.pathname === '/user/login' ? 'active' : ''}`} aria-label="Login">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Link>
    </nav>
  )
}

export default FooterNav
