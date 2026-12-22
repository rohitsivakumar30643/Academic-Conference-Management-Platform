import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, FileText, Award, ChevronRight, Menu, X, Star, TrendingUp } from 'lucide-react';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Professor, MIT",
      content: "This platform has revolutionized how we manage academic conferences. The review process is streamlined and efficient.",
      rating: 5
    },
    {
      name: "Prof. Michael Chen",
      role: "Research Director, Stanford",
      content: "Best conference management system I've used. The AI feedback feature is particularly impressive.",
      rating: 5
    },
    {
      name: "Dr. Emily Williams",
      role: "Department Head, Harvard",
      content: "Professional, reliable, and feature-rich. It handles everything from submissions to scheduling perfectly.",
      rating: 5
    }
  ];

  const features = [
    {
      icon: <FileText size={32} />,
      title: "Smart Paper Submission",
      description: "Submit your research papers with our intelligent submission system that provides instant AI feedback and formatting checks. Our platform supports multiple file formats including PDF, DOC, DOCX, and LaTeX files with automatic conversion and validation."
    },
    {
      icon: <Users size={32} />,
      title: "Expert Review Process",
      description: "Our double-blind review system ensures fair and thorough evaluation by qualified experts in your field. Reviewers are carefully matched based on their expertise and research interests to ensure high-quality, constructive feedback."
    },
    {
      icon: <Calendar size={32} />,
      title: "Conference Management",
      description: "Complete conference lifecycle management from call for papers to final proceedings and certificates. Schedule sessions, manage venues, handle registrations, and generate professional certificates automatically."
    },
    {
      icon: <Award size={32} />,
      title: "Best Paper Awards",
      description: "Automatic award nomination and selection process with comprehensive evaluation criteria. Our AI-powered system identifies outstanding papers based on innovation, impact, and presentation quality."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Analytics Dashboard",
      description: "Real-time analytics and insights to track submission trends, review progress, and conference metrics. Monitor engagement, track deadlines, and generate comprehensive reports for stakeholders."
    },
    {
      icon: <Star size={32} />,
      title: "Quality Assurance",
      description: "Built-in quality checks ensure high standards for all submissions and reviews. Automated plagiarism detection, format validation, and peer review quality metrics maintain academic integrity."
    }
  ];

  const stats = [
    { number: "500+", label: "Conferences Managed" },
    { number: "50,000+", label: "Research Papers" },
    { number: "10,000+", label: "Active Reviewers" },
    { number: "98%", label: "Satisfaction Rate" }
  ];

  const upcomingConferences = [
    {
      id: 1,
      title: "International Conference on Artificial Intelligence and Machine Learning",
      date: "March 15-17, 2024",
      location: "Virtual + Boston, MA",
      deadline: "February 28, 2024",
      description: "Join leading researchers and industry experts for three days of cutting-edge presentations, workshops, and networking opportunities in AI and ML."
    },
    {
      id: 2,
      title: "Web Development and Modern JavaScript Frameworks Summit",
      date: "April 20-22, 2024",
      location: "San Francisco, CA",
      deadline: "March 31, 2024",
      description: "Explore the latest trends in web development, from React and Vue to emerging frameworks. Hands-on workshops and expert-led sessions."
    },
    {
      id: 3,
      title: "Healthcare Innovation and Digital Medicine Conference",
      date: "May 10-12, 2024",
      location: "New York, NY",
      deadline: "April 15, 2024",
      description: "Discover breakthrough innovations in healthcare technology, telemedicine, and digital health solutions transforming patient care."
    },
    {
      id: 4,
      title: "Sustainable Technology and Green Computing Symposium",
      date: "June 5-7, 2024",
      location: "Seattle, WA",
      deadline: "May 20, 2024",
      description: "Focus on environmentally conscious computing, renewable energy systems, and sustainable technology solutions for a greener future."
    },
    {
      id: 5,
      title: "Blockchain and Cryptocurrency Research Forum",
      date: "July 12-14, 2024",
      location: "Miami, FL",
      deadline: "June 25, 2024",
      description: "Deep dive into blockchain technology, cryptocurrency applications, and decentralized finance innovations with industry pioneers."
    },
    {
      id: 6,
      title: "Data Science and Big Analytics Conference",
      date: "August 18-20, 2024",
      location: "Chicago, IL",
      deadline: "August 1, 2024",
      description: "Explore advanced data science techniques, machine learning applications, and big data analytics across various industries."
    }
  ];

  return (
    <div className="home-page">
      {/* Minimalist Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <Link to="/" className="navbar-brand">
            <Calendar className="inline-block mr-2" size={28} />
            ConfHub
          </Link>
          
          <div className="navbar-nav">
            <Link to="/" className="nav-link active">Home</Link>
            <Link to="/conferences" className="nav-link">Conferences</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/login" className="btn btn-ghost">Sign In</Link>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="mobile-nav-link">Home</Link>
          <Link to="/conferences" className="mobile-nav-link">Conferences</Link>
          <Link to="/about" className="mobile-nav-link">About</Link>
          <Link to="/contact" className="mobile-nav-link">Contact</Link>
          <Link to="/login" className="btn btn-ghost">Sign In</Link>
        </div>
      </nav>

      {/* Creative Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Academic Conferences with Smart Management
            </h1>
            <p className="hero-subtitle">
              The most comprehensive platform for organizing, managing, and participating in academic conferences worldwide.
            </p>
            <div className="hero-actions">
              <Link to="/admin-login" className="btn" style={{ background: 'white', color: '#007bff', marginRight: '1rem' }}>
                Admin Login
              </Link>
              <Link to="/participant-login" className="btn" style={{ background: 'transparent', border: '2px solid white', color: 'white' }}>
                Participant Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '4rem 20px', background: '#f8f9fa', width: '100%' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', color: '#333', maxWidth: '100%' }}>Our Impact in Numbers</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', maxWidth: '100%', margin: '0 auto' }}>
          {stats.map((stat, index) => (
            <div key={index} style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#007bff', marginBottom: '0.5rem' }}>{stat.number}</div>
              <div style={{ color: '#666', fontSize: '1.1rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 20px', width: '100%' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem', color: '#333', maxWidth: '100%' }}>Powerful Features for Academic Excellence</h2>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#666', marginBottom: '3rem', maxWidth: '1000px', margin: '0 auto 3rem' }}>
          Everything you need to manage successful academic conferences with cutting-edge technology and seamless user experience
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', maxWidth: '100%', margin: '0 auto' }}>
          {features.map((feature, index) => (
            <div key={index} style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <div style={{ marginBottom: '1.5rem', color: '#007bff' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: '#333' }}>{feature.title}</h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Conferences Section */}
      <section style={{ padding: '4rem 20px', background: '#f8f9fa', width: '100%' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem', color: '#333', maxWidth: '100%' }}>Upcoming Conferences</h2>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#666', marginBottom: '3rem', maxWidth: '1000px', margin: '0 auto 3rem' }}>
          Join prestigious academic events from around the world and connect with leading researchers in your field
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', maxWidth: '100%', margin: '0 auto' }}>
          {upcomingConferences.map((conference) => (
            <div key={conference.id} style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', height: '150px', position: 'relative' }}>
                <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#28a745', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.8rem' }}>Open for Submissions</span>
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#333' }}>{conference.title}</h3>
                <p style={{ color: '#666', marginBottom: '1rem', fontSize: '0.9rem' }}>{conference.description}</p>
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                    <Calendar size={16} /> {conference.date}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                    <Users size={16} /> {conference.location}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#dc3545', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    <FileText size={16} /> Deadline: {conference.deadline}
                  </div>
                </div>
                <Link to={`/conferences/${conference.id}`} className="btn" style={{ width: '100%', textAlign: 'center' }}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/conferences" className="btn" style={{ background: 'transparent', border: '2px solid #007bff', color: '#007bff' }}>
            View All Conferences <ChevronRight size={20} style={{ marginLeft: '0.5rem' }} />
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '4rem 20px', width: '100%' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem', color: '#333', maxWidth: '100%' }}>What Academics Say</h2>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#666', marginBottom: '3rem', maxWidth: '1000px', margin: '0 auto 3rem' }}>
          Trusted by leading institutions and researchers worldwide for exceptional conference management
        </p>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ background: 'white', padding: '3rem', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'relative' }}>
            <div style={{ fontSize: '3rem', color: '#007bff', marginBottom: '2rem', position: 'absolute', top: '1rem', left: '2rem' }}>"</div>
            <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '2rem', color: '#333', lineHeight: '1.8' }}>
              "{testimonials[activeTestimonial].content}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#007bff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.5rem' }}>
                {testimonials[activeTestimonial].name.charAt(0)}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold', color: '#333', marginBottom: '0.25rem' }}>{testimonials[activeTestimonial].name}</div>
                <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{testimonials[activeTestimonial].role}</div>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={16} style={{ color: '#ffc107' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                style={{ 
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  background: index === activeTestimonial ? '#007bff' : '#ddd',
                  border: 'none',
                  cursor: 'pointer'
                }}
                onClick={() => setActiveTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '4rem 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', textAlign: 'center', width: '100%' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', maxWidth: '100%' }}>Ready to Transform Your Conference Experience?</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9, maxWidth: '800px', margin: '0 auto 2rem' }}>
          Join thousands of academics who are already using our platform to streamline their conference management
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/admin-login" className="btn" style={{ background: 'white', color: '#007bff' }}>
            Admin Login
          </Link>
          <Link to="/participant-login" className="btn" style={{ background: 'transparent', border: '2px solid white', color: 'white' }}>
            Participant Login
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#333', color: 'white', padding: '3rem 20px 1rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem', maxWidth: '100%' }}>
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>ConfHub</h3>
            <p style={{ marginBottom: '1rem', opacity: 0.8, lineHeight: '1.6' }}>
              The leading platform for academic conference management, connecting researchers worldwide and facilitating knowledge exchange.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', color: 'white', textDecoration: 'none', fontSize: '0.9rem' }}>Twitter</a>
              <a href="#" style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', color: 'white', textDecoration: 'none', fontSize: '0.9rem' }}>LinkedIn</a>
              <a href="#" style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', color: 'white', textDecoration: 'none', fontSize: '0.9rem' }}>GitHub</a>
            </div>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>Platform</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/features" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Features</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/pricing" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Pricing</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/integrations" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Integrations</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/api" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>API</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>Support</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/help" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Help Center</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/documentation" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Documentation</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/contact" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Contact Us</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/status" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>System Status</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>Company</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/about" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>About Us</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/careers" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Careers</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/blog" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Blog</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link to="/privacy" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', textAlign: 'center', color: 'rgba(255,255,255,0.6)' }}>
          <p>&copy; 2024 ConfHub. All rights reserved. | Terms of Service | Privacy Policy</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
