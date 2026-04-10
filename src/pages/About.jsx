import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <span className="about-subtitle">Our Legacy</span>
          <h1 className="about-title">Built on Trust, Driven by Excellence</h1>
        </div>
      </div>

      <section className="about-section">
        <div className="container about-grid">
          <div className="about-content">
            <h2 className="section-heading">Our Mission</h2>
            <p className="about-text">
              Shri Law Chambers was founded on the principle that every individual and business deserves 
              unwavering legal representation. For over two decades, we have stood as a beacon of 
              integrity in the legal community.
            </p>
            <p className="about-text">
              Our approach is simple yet profound: we combine intense intellectual rigor with 
              a deep understanding of our clients' human needs. We don't just win cases; we 
              build lasting relationships based on measurable results and mutual respect.
            </p>
          </div>
          <div className="about-image-side">
            <img 
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop" 
              alt="Law Office Library" 
              className="side-img" 
            />
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="values-header">
            <h2 className="section-heading">Our Philosophy</h2>
          </div>
          <div className="values-grid">
            <div className="value-item">
              <h3>Integrity</h3>
              <p>We maintain the highest ethical standards in every action we take.</p>
            </div>
            <div className="value-item">
              <h3>Precision</h3>
              <p>In legal matters, details are everything. We leave no stone unturned.</p>
            </div>
            <div className="value-item">
              <h3>Innovation</h3>
              <p>Modern problems require modern solutions. We stay ahead of legal trends.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
