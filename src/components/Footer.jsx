import React from 'react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">SHRI LAW CHAMBERS</h2>
            <p className="footer-tagline">
              Providing exceptional legal counsel with a commitment to integrity and excellence.
            </p>
          </div>
          
          <div className="footer-links-group">
            <div className="footer-col">
              <h4 className="footer-col-title">Practice Areas</h4>
              <ul className="footer-list">
                <li><a href="#services">Corporate Law</a></li>
                <li><a href="#services">Civil Litigation</a></li>
                <li><a href="#services">Family Law</a></li>
                <li><a href="#services">Criminal Defense</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-list">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4 className="footer-col-title">Contact</h4>
              <ul className="footer-list">
                <li>contact@shrilaw.com</li>
                <li>+1 (555) 000-1111</li>
                <li>123 Legal Plaza, Suite 400</li>
                <li>New Delhi, India</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-info">
            <p>&copy; {currentYear} Shri Law Chambers. All Rights Reserved.</p>
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <span className="footer-dot">•</span>
            <a href="#">Terms of Service</a>
            <span className="footer-dot">•</span>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
