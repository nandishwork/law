import React from 'react'
import { Briefcase, Gavel, Shield, Lightbulb, Users, Building2 } from 'lucide-react'
import './Services.css'

const Services = () => {
  const practices = [
    {
      title: "Corporate Law",
      desc: "Guiding businesses through complex legal landscapes, from formation to cross-border transactions.",
      icon: <Briefcase size={32} strokeWidth={1.5} />
    },
    {
      title: "Civil Litigation",
      desc: "Strategic representation in disputes, ensuring your rights are protected in every courtroom.",
      icon: <Gavel size={32} strokeWidth={1.5} />
    },
    {
      title: "Criminal Defense",
      desc: "Vigorous defense for individuals and corporations, protecting fundamental liberties with rigor.",
      icon: <Shield size={32} strokeWidth={1.5} />
    },
    {
      title: "Intellectual Property",
      desc: "Safeguarding your innovations and creative assets in a rapidly evolving global market.",
      icon: <Lightbulb size={32} strokeWidth={1.5} />
    },
    {
      title: "Family Law",
      desc: "Compassionate counsel for matrimonial matters, adoption, and complex estate planning.",
      icon: <Users size={32} strokeWidth={1.5} />
    },
    {
      title: "Real Estate",
      desc: "Comprehensive support for property acquisitions, developments, and commercial leasing.",
      icon: <Building2 size={32} strokeWidth={1.5} />
    }
  ]

  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="container">
          <span className="services-subtitle">Expertise</span>
          <h1 className="services-title">Specialized Legal Solutions</h1>
        </div>
      </div>

      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {practices.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-text">{service.desc}</p>
                <a href="/contact" className="service-learn-more">
                  Consult Now →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="consultation-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Need expert legal advice?</h2>
            <p>Our specialists are ready to help you navigate your legal challenges.</p>
            <a href="/contact" className="cta-btn">Book a Free Consultation</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
