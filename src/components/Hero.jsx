import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <div className="hero-text">
          <h1 className="hero-title">
            Expert Legal <br />
            <span className="title-highlight">Solutions You Can Trust</span>
          </h1>
          <p className="hero-subtitle">
            Providing sophisticated, strategic, and professional legal representation 
            tailored to your unique needs and challenges.
          </p>
          <div className="hero-btns">
            <Link to="/contact" className="btn btn-primary">
              BOOK CONSULTATION
            </Link>
            <Link to="/services" className="btn btn-secondary">
              EXPLORE SERVICES
            </Link>
          </div>
        </div>
        
        {/* Aesthetic design element */}
        <div className="hero-badge">
          <div className="badge-line"></div>
          <span className="badge-text">EST. 1998</span>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
