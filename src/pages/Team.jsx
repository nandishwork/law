import React from 'react'
import './Team.css'

const Team = () => {
  const members = [
    {
      name: "Adv. Arjun Shri",
      role: "Founder & Senior Partner",
      bio: "With 30+ years of experience in Supreme Court litigation, Adv. Arjun leads the chambers with unmatched legal acumen.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Sarah Jenkins",
      role: "Partner, Corporate Law",
      bio: "Specializing in international M&A and corporate restructuring, Sarah has served over 100 Fortune 500 clients.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop"
    },
    {
      name: "David Verma",
      role: "Head of Civil Litigation",
      bio: "A strategic mastermind in complex civil disputes, known for his relentless pursuit of justice for his clients.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Meera Kapoor",
      role: "Senior Associate, Family Law",
      bio: "Providing compassionate and expert guidance in matrimonial matters and child custody cases for over 12 years.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
    }
  ]

  return (
    <div className="team-page">
      <div className="team-hero">
        <div className="container">
          <span className="team-subtitle">Our People</span>
          <h1 className="team-title">Meet Our Experts</h1>
        </div>
      </div>

      <section className="team-grid-section">
        <div className="container">
          <div className="team-grid">
            {members.map((member, index) => (
              <div key={index} className="member-card">
                <div className="member-image-container">
                  <img src={member.image} alt={member.name} className="member-image" />
                </div>
                <div className="member-info">
                  <span className="member-role">{member.role}</span>
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="careers-cta">
        <div className="container">
          <div className="cta-wrapper">
            <h2>Join Our Legacy</h2>
            <p>We are always looking for exceptional talent to join Shri Law Chambers.</p>
            <a href="/contact" className="cta-link-btn">View Opportunities</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Team
