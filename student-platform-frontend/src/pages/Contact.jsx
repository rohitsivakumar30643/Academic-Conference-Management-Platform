import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, Menu, X, CheckCircle, Calendar } from 'lucide-react';

const Contact = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        type: 'general'
      });
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(''), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email Support",
      details: ["support@confhub.com", "help@confhub.com"],
      description: "Get help within 24 hours"
    },
    {
      icon: <Phone size={24} />,
      title: "Phone Support",
      details: ["+1 (555) 123-4567", "+44 20 7123 4567"],
      description: "Mon-Fri, 9AM-6PM EST"
    },
    {
      icon: <MapPin size={24} />,
      title: "Office Locations",
      details: ["New York, USA", "London, UK", "Singapore"],
      description: "Global presence for better support"
    },
    {
      icon: <Clock size={24} />,
      title: "Business Hours",
      details: ["Mon-Fri: 9AM-6PM EST", "Sat-Sun: Emergency only"],
      description: "24/7 emergency support available"
    }
  ];

  const faqs = [
    {
      question: "How do I submit a paper to a conference?",
      answer: "Simply create an account, browse conferences, and click 'Submit Paper' on any conference page. Follow the step-by-step submission process."
    },
    {
      question: "What file formats are supported for paper submissions?",
      answer: "We accept PDF, DOC, DOCX, and LaTeX files. Maximum file size is 10MB per submission."
    },
    {
      question: "How long does the review process take?",
      answer: "Review times vary by conference but typically range from 2-6 weeks. You can track your submission status in real-time."
    },
    {
      question: "Can I update my submission after it's been submitted?",
      answer: "Yes, you can update your submission until the review process begins. After that, updates require special permission."
    },
    {
      question: "How do I become a reviewer?",
      answer: "Sign up as a reviewer, complete your profile with expertise areas, and apply to review for conferences in your field."
    }
  ];

  return (
    <div className="contact-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-brand">
            <Calendar className="inline-block mr-2" size={28} />
            ConfHub
          </Link>
          
          <div className="navbar-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/conferences" className="nav-link">Conferences</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link active">Contact</Link>
            <Link to="/login" className="btn btn-primary">Sign In</Link>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="mobile-nav-link">Home</Link>
          <Link to="/conferences" className="mobile-nav-link">Conferences</Link>
          <Link to="/about" className="mobile-nav-link">About</Link>
          <Link to="/contact" className="mobile-nav-link">Contact</Link>
          <Link to="/login" className="btn btn-primary">Sign In</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1 className="page-hero-title">Get in Touch</h1>
            <p className="page-hero-subtitle">
              We're here to help you make your academic conference experience exceptional
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Multiple Ways to Reach Us</h2>
            <p className="section-subtitle">
              Choose the method that works best for you
            </p>
          </div>

          <div className="contact-info">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-item">
                <div className="contact-icon">
                  {info.icon}
                </div>
                <div className="contact-details">
                  <h3>{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i}>{detail}</p>
                  ))}
                  <p className="text-muted">{info.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-section" style={{ background: '#f7fafc' }}>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-section">
              <div className="section-header">
                <h2 className="section-title">Send Us a Message</h2>
                <p className="section-subtitle">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>
              </div>

              {submitStatus === 'success' && (
                <div className="alert alert-success">
                  <CheckCircle size={20} className="mr-2" />
                  Thank you for your message! We'll respond within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                    placeholder="How can we help you?"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Inquiry Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="technical">Technical Support</option>
                    <option value="billing">Billing Question</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-input form-textarea"
                    required
                    rows={6}
                    placeholder="Please describe your inquiry in detail..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg"
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner mr-2" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} className="mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="faq-section">
              <div className="section-header">
                <h2 className="section-title">Frequently Asked Questions</h2>
                <p className="section-subtitle">
                  Quick answers to common questions
                </p>
              </div>

              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <details key={index} className="faq-item">
                    <summary className="faq-question">
                      {faq.question}
                    </summary>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>

              <div className="faq-cta">
                <h3>Still have questions?</h3>
                <p>Our support team is always ready to help</p>
                <Link to="/help" className="btn btn-outline">
                  Visit Help Center
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Visit Our Offices</h2>
            <p className="section-subtitle">
              Stop by and say hello at any of our global locations
            </p>
          </div>
          
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-content">
                <MapPin size={48} className="map-icon" />
                <h3>Interactive Map</h3>
                <p>Find our office locations worldwide</p>
                <div className="office-list">
                  <div className="office-item">
                    <h4>New York Headquarters</h4>
                    <p>123 Tech Street, New York, NY 10001</p>
                  </div>
                  <div className="office-item">
                    <h4>London Office</h4>
                    <p>456 Innovation Ave, London, UK EC1A 1BB</p>
                  </div>
                  <div className="office-item">
                    <h4>Singapore Office</h4>
                    <p>789 Digital Road, Singapore 238873</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="emergency-section">
        <div className="container">
          <div className="emergency-card">
            <div className="emergency-content">
              <h2 className="emergency-title">Emergency Support</h2>
              <p className="emergency-description">
                For urgent conference-related issues during active events, we offer 24/7 emergency support.
              </p>
              <div className="emergency-actions">
                <a href="tel:+15551234567" className="btn btn-primary">
                  <Phone size={20} className="mr-2" />
                  Emergency Hotline
                </a>
                <a href="mailto:emergency@confhub.com" className="btn btn-outline">
                  <Mail size={20} className="mr-2" />
                  Emergency Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>ConfHub</h3>
              <p>The leading platform for academic conference management, connecting researchers worldwide.</p>
              <div className="social-links">
                <a href="#" className="social-link">Twitter</a>
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">GitHub</a>
              </div>
            </div>
            
            <div className="footer-section">
              <h3>Platform</h3>
              <ul className="footer-links">
                <li><Link to="/features">Features</Link></li>
                <li><Link to="/pricing">Pricing</Link></li>
                <li><Link to="/integrations">Integrations</Link></li>
                <li><Link to="/api">API</Link></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Support</h3>
              <ul className="footer-links">
                <li><Link to="/help">Help Center</Link></li>
                <li><Link to="/documentation">Documentation</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/status">System Status</Link></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Company</h3>
              <ul className="footer-links">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 ConfHub. All rights reserved. | Terms of Service | Privacy Policy</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
