import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAboutPage = location.pathname === '/about';
  const isContactPage = location.pathname === '/contact';
  const isServicesPage = location.pathname === '/services';
  const isTeamPage = location.pathname === '/team';
  const isFAQPage = location.pathname === '/faq';

  return (
    <nav className={`navbar ${isScrolled || isAboutPage || isContactPage || isServicesPage || isTeamPage || isFAQPage ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/">
            SHRI LAW <span className="logo-accent">CHAMBERS</span>
          </Link>
        </div>

        {/* Center Links */}
        <div className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/services" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
          <Link to="/team" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Team</Link>
          <Link to="/faq" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>FAQ</Link>
          <Link to="/contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </div>

        {/* Right Side */}
        <div className="navbar-actions">
          <button className="search-btn" aria-label="Search">
            <Search size={20} />
          </button>
          <a href="#consultation" className="consultation-btn">
            BOOK CONSULTATION
          </a>
          
          {/* Mobile Toggle */}
          <button 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="hamburger-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
