import React from 'react'
import './Intro.css'

const Intro = () => {
  return (
    <section className="intro-section">
      <div className="container intro-container">
        <div className="intro-image-container">
          <img 
            src="https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Legal Office" 
            className="intro-image" 
          />
        </div>
        <div className="intro-content">
          <span className="intro-subtitle">Quick Intro</span>
          <h2 className="intro-title">Advocating for your success with precision and integrity</h2>
          <p className="intro-text">
            At Shri Law Chambers, we combine traditional legal values with modern strategic thinking. 
            Our dedicated team of professionals is committed to providing exceptional legal counsel 
            tailored to the unique needs of each client.
          </p>
          <p className="intro-text">
            Whatever the complexity of the matter, we approach every case with the same level 
            of dedication and rigor, ensuring that your interests are always protected.
          </p>
          <a href="#about" className="intro-link">
            Learn more about our practice
            <span className="link-underline"></span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Intro
