import React, { useState } from 'react';
import { Calendar, Users, FileText, Award, Shield, GraduationCap, Mail, Lock, Eye, EyeOff, AlertCircle, Star, TrendingUp, Menu, X, ChevronRight, CheckCircle } from 'lucide-react';
import AdminDashboardNew from './AdminDashboardNew';

const AllInOne = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [loginType, setLoginType] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const features = [
    {
      icon: <FileText size={32} />,
      title: "Smart Paper Submission",
      description: "Submit your research papers with our intelligent submission system that provides instant AI feedback and formatting checks."
    },
    {
      icon: <Users size={32} />,
      title: "Expert Review Process",
      description: "Our double-blind review system ensures fair and thorough evaluation by qualified experts in your field."
    },
    {
      icon: <Calendar size={32} />,
      title: "Conference Management",
      description: "Complete conference lifecycle management from call for papers to final proceedings and certificates."
    },
    {
      icon: <Award size={32} />,
      title: "Best Paper Awards",
      description: "Automatic award nomination and selection process with comprehensive evaluation criteria."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Analytics Dashboard",
      description: "Real-time analytics and insights to track submission trends, review progress, and conference metrics."
    },
    {
      icon: <Star size={32} />,
      title: "Quality Assurance",
      description: "Built-in quality checks ensure high standards for all submissions and reviews."
    }
  ];

  const stats = [
    { number: "500+", label: "Conferences Managed" },
    { number: "50,000+", label: "Research Papers" },
    { number: "10,000+", label: "Active Reviewers" },
    { number: "98%", label: "Satisfaction Rate" }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (loginType === 'admin' && formData.email === 'admin@confhub.com' && formData.password === 'admin123') {
        setCurrentUser({ email: formData.email, role: 'admin', name: 'Admin User' });
        setActiveSection('admin-dashboard');
      } else if (loginType === 'participant' && formData.email === 'participant@confhub.com' && formData.password === 'participant123') {
        setCurrentUser({ email: formData.email, role: 'participant', name: 'Participant User' });
        setActiveSection('participant-dashboard');
      } else {
        setError('Invalid email or password');
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveSection('home');
    setFormData({ email: '', password: '' });
  };

  const renderNavigation = () => (
    <nav style={{
      background: 'white',
      padding: '1rem 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#333',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Calendar size={28} />
          ConfHub
        </div>
        
        <div style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <button
            onClick={() => setActiveSection('home')}
            style={{
              background: 'none',
              border: 'none',
              color: activeSection === 'home' ? '#007bff' : '#666',
              cursor: 'pointer',
              fontWeight: activeSection === 'home' ? '600' : '400'
            }}
          >
            Home
          </button>
          <button
            onClick={() => setActiveSection('about')}
            style={{
              background: 'none',
              border: 'none',
              color: activeSection === 'about' ? '#007bff' : '#666',
              cursor: 'pointer',
              fontWeight: activeSection === 'about' ? '600' : '400'
            }}
          >
            About
          </button>
          <button
            onClick={() => setActiveSection('contact')}
            style={{
              background: 'none',
              border: 'none',
              color: activeSection === 'contact' ? '#007bff' : '#666',
              cursor: 'pointer',
              fontWeight: activeSection === 'contact' ? '600' : '400'
            }}
          >
            Contact
          </button>
          
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: '#666' }}>
                Welcome, {currentUser.name}
              </span>
              <button
                onClick={handleLogout}
                style={{
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => { setLoginType('admin'); setActiveSection('login'); }}
                style={{
                  background: '#007bff',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Admin Login
              </button>
              <button
                onClick={() => { setLoginType('participant'); setActiveSection('login'); }}
                style={{
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Participant Login
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );

  const renderHome = () => (
    <div>
      <section style={{
        padding: '4rem 20px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Transform Academic Conferences with Smart Management
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
          The most comprehensive platform for organizing, managing, and participating in academic conferences worldwide.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => { setLoginType('admin'); setActiveSection('login'); }}
            style={{
              background: 'white',
              color: '#007bff',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600'
            }}
          >
            Admin Login
          </button>
          <button
            onClick={() => { setLoginType('participant'); setActiveSection('login'); }}
            style={{
              background: 'transparent',
              border: '2px solid white',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600'
            }}
          >
            Participant Login
          </button>
        </div>
      </section>

      <section style={{ padding: '4rem 20px', background: '#f8f9fa' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', color: '#333' }}>
          Our Impact in Numbers
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              textAlign: 'center',
              padding: '2rem',
              background: 'white',
              borderRadius: '10px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#007bff', marginBottom: '0.5rem' }}>
                {stat.number}
              </div>
              <div style={{ color: '#666', fontSize: '1.1rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem 20px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem', color: '#333' }}>
          Powerful Features
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          {features.map((feature, index) => (
            <div key={index} style={{
              padding: '2rem',
              background: 'white',
              borderRadius: '10px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <div style={{ marginBottom: '1.5rem', color: '#007bff' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: '#333' }}>{feature.title}</h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderLogin = () => (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: loginType === 'admin' ? 
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 
        'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        width: '100%',
        maxWidth: '480px'
      }}>
        <div style={{
          background: loginType === 'admin' ? 
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 
            'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
          padding: '2rem',
          textAlign: 'center',
          color: 'white'
        }}>
          {loginType === 'admin' ? <Shield size={48} /> : <GraduationCap size={48} />}
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700', margin: '1rem 0 0.5rem' }}>
            {loginType === 'admin' ? 'Admin' : 'Participant'} Login
          </h1>
        </div>

        <form onSubmit={handleLogin} style={{ padding: '2rem' }}>
          {error && (
            <div style={{
              background: '#fee2e2',
              border: '1px solid #fecaca',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#dc2626'
            }}>
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: '600',
              color: '#374151'
            }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={20} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af'
              }} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder={loginType === 'admin' ? 'admin@confhub.com' : 'participant@confhub.com'}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 3rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: '600',
              color: '#374151'
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af'
              }} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Enter your password"
                required
                style={{
                  width: '100%',
                  padding: '0.75rem 3rem 0.75rem 3rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#9ca3af'
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '0.875rem',
              background: loginType === 'admin' ? 
                'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 
                'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1
            }}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{
          padding: '1.5rem 2rem',
          borderTop: '1px solid #e5e7eb',
          textAlign: 'center',
          backgroundColor: '#f9fafb'
        }}>
          <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>
            {loginType === 'admin' ? 'Not an admin?' : 'Are you an admin?'}{' '}
            <button
              onClick={() => { setLoginType(loginType === 'admin' ? 'participant' : 'admin'); }}
              style={{
                background: 'none',
                border: 'none',
                color: loginType === 'admin' ? '#667eea' : '#4ECDC4',
                textDecoration: 'none',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Login as {loginType === 'admin' ? 'Participant' : 'Admin'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  const renderAdminDashboard = () => (
    <AdminDashboardNew />
  );

  const renderParticipantDashboard = () => (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>
        Participant Dashboard
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>My Submissions</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff' }}>3</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Under Review</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107' }}>2</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Accepted</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>1</p>
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>About ConfHub</h1>
      <p style={{ lineHeight: '1.6', marginBottom: '1rem', color: '#666' }}>
        ConfHub is the leading platform for academic conference management, connecting researchers worldwide and facilitating knowledge exchange.
      </p>
      <p style={{ lineHeight: '1.6', marginBottom: '1rem', color: '#666' }}>
        Our mission is to streamline the entire conference lifecycle, from paper submission to final proceedings, making academic collaboration more efficient and accessible.
      </p>
      <h2 style={{ fontSize: '1.5rem', margin: '2rem 0 1rem', color: '#333' }}>Our Vision</h2>
      <p style={{ lineHeight: '1.6', color: '#666' }}>
        To create a global platform where academic knowledge flows freely, where researchers can collaborate seamlessly, and where groundbreaking ideas find their audience.
      </p>
    </div>
  );

  const renderContact = () => (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>Contact Us</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Get in Touch</h3>
          <p style={{ marginBottom: '0.5rem', color: '#666' }}>
            <strong>Email:</strong> support@confhub.com
          </p>
          <p style={{ marginBottom: '0.5rem', color: '#666' }}>
            <strong>Phone:</strong> +1 (555) 123-4567
          </p>
          <p style={{ color: '#666' }}>
            <strong>Address:</strong> 123 Academic Lane, Research City, RC 12345
          </p>
        </div>
        <div>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Office Hours</h3>
          <p style={{ marginBottom: '0.5rem', color: '#666' }}>
            Monday - Friday: 9:00 AM - 6:00 PM
          </p>
          <p style={{ color: '#666' }}>
            Saturday - Sunday: Closed
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return renderHome();
      case 'login':
        return renderLogin();
      case 'admin-dashboard':
        return renderAdminDashboard();
      case 'participant-dashboard':
        return renderParticipantDashboard();
      case 'about':
        return renderAbout();
      case 'contact':
        return renderContact();
      default:
        return renderHome();
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {renderNavigation()}
      {renderContent()}
      
      <footer style={{ background: '#333', color: 'white', padding: '3rem 20px 1rem', textAlign: 'center' }}>
        <p>&copy; 2024 ConfHub. All rights reserved. | Terms of Service | Privacy Policy</p>
      </footer>
    </div>
  );
};

export default AllInOne;
