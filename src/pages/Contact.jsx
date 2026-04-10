import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <span className="contact-subtitle">Get In Touch</span>
          <h1 className="contact-title">Let’s discuss your case</h1>
        </div>
      </div>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-form-container">
            <h2 className="section-heading">Send a Message</h2>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select>
                  <option>General Inquiry</option>
                  <option>Corporate Law</option>
                  <option>Civil Litigation</option>
                  <option>Family Law</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="6" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

          <div className="contact-info-container">
            <div className="info-block">
              <h3 className="info-title">Global Headquarters</h3>
              <p className="info-text">
                123 Legal Plaza, Suite 400<br />
                New Delhi, India 110001
              </p>
            </div>
            
            <div className="info-block">
              <h3 className="info-title">Contact Details</h3>
              <p className="info-text">
                <strong>Email:</strong> contact@shrilaw.com<br />
                <strong>Direct:</strong> +91 (11) 555-0123<br />
                <strong>Support:</strong> +1 (555) 000-1111
              </p>
            </div>

            <div className="info-block">
              <h3 className="info-title">Working Hours</h3>
              <p className="info-text">
                Monday — Friday: 9:00 AM – 6:00 PM<br />
                Saturday: By Appointment Only<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Aesthetic Map Space */}
      <section className="map-section">
        <div className="map-placeholder">
          <div className="container">
            <div className="map-overlay">
              <span>Map Integration Space</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
