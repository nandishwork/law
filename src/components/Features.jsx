import React from 'react'
import './Features.css'

const Features = () => {
  const features = [
    {
      title: "Strategic Excellence",
      description: "We don't just practice law; we master the art of strategy to ensure your interests are always protected.",
      icon: "01"
    },
    {
      title: "Client-Centric Approach",
      description: "Your goals are our priority. We provide personalized legal counsel tailored specifically to your unique situation.",
      icon: "02"
    },
    {
      title: "Proven Results",
      description: "With a legacy of successful advocacy, we bring the experience and rigor needed to win complex cases.",
      icon: "03"
    },
    {
      title: "Deep Expertise",
      description: "Our team consists of specialists across multiple legal domains, ensuring comprehensive and expert representation.",
      icon: "04"
    }
  ]

  return (
    <section className="features-section">
      <div className="container">
        <div className="features-header">
          <span className="features-subtitle">Our Values</span>
          <h2 className="features-title">Why Choose Shri Law Chambers</h2>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <span className="feature-number">{feature.icon}</span>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-text">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
