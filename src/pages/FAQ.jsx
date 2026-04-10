import React, { useState } from 'react'
import './FAQ.css'

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What areas of law do you specialize in?",
      answer: "We specialize in a broad spectrum of legal services including Corporate Law, Civil Litigation, Criminal Defense, Intellectual Property, and Family Law. Each department is headed by experts with decades of experience."
    },
    {
      question: "How do your legal fees work?",
      answer: "Our fee structure varies depending on the complexity and nature of the case. We offer fixed-fee arrangements for standard services and hourly rates for complex litigation. All costs are discussed transparently during the initial consultation."
    },
    {
      question: "What should I bring to my first consultation?",
      answer: "Please bring all relevant documents, including contracts, correspondence, court notices, and any identification. The more information you provide, the better we can assess your situation."
    },
    {
      question: "Do you handle international legal matters?",
      answer: "Yes, our Corporate and Intellectual Property departments frequently handle cross-border transactions and international disputes, collaborating with a global network of legal partners."
    },
    {
      question: "How long will my legal matter take to resolve?",
      answer: "Legal timelines are highly dependent on court schedules and the complexity of the case. During our initial assessment, we provide an estimated timeline and keep you updated at every milestone."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <div className="faq-hero">
        <div className="container">
          <span className="faq-subtitle">Common Questions</span>
          <h1 className="faq-title">Frequently Asked Questions</h1>
        </div>
      </div>

      <div className="faq-image-section">
        <div className="container">
          <div className="landscape-image-container">
            <img 
              src="https://images.unsplash.com/photo-1436450412740-6b988f486c6b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Legal Library Landscape" 
              className="landscape-img" 
            />
          </div>
        </div>
      </div>

      <section className="faq-content-section">
        <div className="container">
          <div className="faq-accordion">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">{activeIndex === index ? '−' : '+'}</span>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-cta">
        <div className="container">
          <div className="faq-cta-box">
            <h2>Still have questions?</h2>
            <p>If you can't find the answer you're looking for, please contact our team directly.</p>
            <a href="/contact" className="faq-contact-btn">Contact Our Support Team</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
