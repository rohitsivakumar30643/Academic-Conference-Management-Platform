import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Target, Award, Globe, ChevronRight, Menu, X, Calendar, CheckCircle } from 'lucide-react';

const About = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "CEO & Founder",
      bio: "PhD in Computer Science from MIT with 15+ years of experience in academic publishing and conference management.",
      image: "/images/team/sarah.jpg"
    },
    {
      name: "Prof. Michael Chen",
      role: "Chief Technology Officer",
      bio: "Former Stanford professor specializing in educational technology and scalable systems architecture.",
      image: "/images/team/michael.jpg"
    },
    {
      name: "Dr. Emily Williams",
      role: "Head of Academic Relations",
      bio: "Harvard-educated academic with extensive experience in international conference coordination.",
      image: "/images/team/emily.jpg"
    },
    {
      name: "James Rodriguez",
      role: "VP of Engineering",
      bio: "Full-stack developer with expertise in building scalable educational platforms.",
      image: "/images/team/james.jpg"
    }
  ];

  const milestones = [
    {
      year: "2019",
      title: "Foundation",
      description: "ConfHub founded with a mission to digitize academic conferences"
    },
    {
      year: "2020",
      title: "First Launch",
      description: "Platform launched with 10 conferences and 1,000 users"
    },
    {
      year: "2021",
      title: "Rapid Growth",
      description: "Expanded to 100+ conferences and 10,000 active users"
    },
    {
      year: "2022",
      title: "AI Integration",
      description: "Introduced AI-powered review and feedback system"
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Reached 50,000+ users across 50+ countries"
    },
    {
      year: "2024",
      title: "Innovation Leader",
      description: "Leading platform with 500+ conferences managed"
    }
  ];

  const values = [
    {
      icon: <Target size={32} />,
      title: "Mission-Driven",
      description: "We exist to advance academic knowledge sharing and collaboration worldwide."
    },
    {
      icon: <Users size={32} />,
      title: "Community First",
      description: "Our platform is built by academics, for academics."
    },
    {
      icon: <Award size={32} />,
      title: "Excellence",
      description: "We strive for the highest standards in quality and service."
    },
    {
      icon: <Globe size={32} />,
      title: "Global Impact",
      description: "Connecting researchers and institutions across the globe."
    }
  ];

  const partners = [
    { name: "MIT", logo: "/images/partners/mit.png" },
    { name: "Stanford", logo: "/images/partners/stanford.png" },
    { name: "Harvard", logo: "/images/partners/harvard.png" },
    { name: "Oxford", logo: "/images/partners/oxford.png" },
    { name: "Cambridge", logo: "/images/partners/cambridge.png" },
    { name: "IEEE", logo: "/images/partners/ieee.png" }
  ];

  return (
    <div className="about-page">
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
            <Link to="/about" className="nav-link active">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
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
            <h1 className="page-hero-title">About ConfHub</h1>
            <p className="page-hero-subtitle">
              Empowering academic excellence through innovative conference management technology
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Mission</h2>
            <p className="section-subtitle">
              Transforming how academic communities connect, collaborate, and share knowledge
            </p>
          </div>
          
          <div className="mission-content">
            <div className="mission-text">
              <p className="lead">
                ConfHub was born from a simple observation: academic conferences are the lifeblood of research progress, 
                yet the process of organizing and participating in them remains fragmented and inefficient.
              </p>
              <p>
                We believe that great ideas deserve better platforms. Our mission is to provide the most comprehensive, 
                intuitive, and powerful conference management solution that enables researchers to focus on what matters most - 
                advancing human knowledge through collaboration and discovery.
              </p>
              <p>
                Since our founding in 2019, we've been privileged to serve over 50,000 academics from more than 
                50 countries, helping manage over 500 conferences that have showcased groundbreaking research 
                across every discipline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Journey</h2>
            <p className="section-subtitle">
              From startup to industry leader in academic conference management
            </p>
          </div>
          
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker">
                  <div className="timeline-year">{milestone.year}</div>
                </div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{milestone.title}</h3>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-subtitle">
              Experienced academics and technologists committed to your success
            </p>
          </div>
          
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <div className="team-avatar">
                    {member.name.charAt(0)}
                  </div>
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="partners-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Trusted by Leading Institutions</h2>
            <p className="section-subtitle">
              Partnering with the world's most prestigious academic institutions
            </p>
          </div>
          
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <div key={index} className="partner-card">
                <div className="partner-logo">
                  {partner.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Conferences Managed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Countries</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Join Our Mission</h2>
            <p className="cta-subtitle">
              Be part of the revolution in academic conference management
            </p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started Today
                <ChevronRight className="ml-2" size={20} />
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                Contact Us
              </Link>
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

export default About;
