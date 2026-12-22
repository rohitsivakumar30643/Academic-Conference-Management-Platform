import React, { useState } from 'react';
import { Shield, GraduationCap, Mail, Lock, Eye, EyeOff, AlertCircle, Calendar, FileText, Users, BarChart, Plus, Edit, Trash2, Award, BookOpen, Globe, Clock, CheckCircle, TrendingUp, UserCheck, FileCheck, Settings, LogOut, Menu, X, ChevronRight, Star, Users2, Briefcase, Target, Zap } from 'lucide-react';

const SimpleAllInOne = () => {
  console.log('SimpleAllInOne component rendering');
  const [activeSection, setActiveSection] = useState('home');
  const [loginType, setLoginType] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [participantActiveTab, setParticipantActiveTab] = useState('dashboard');
  const [adminActiveTab, setAdminActiveTab] = useState('dashboard');
  const [captcha, setCaptcha] = useState({ question: '', answer: 0, userAnswer: '' });
  const [conferences, setConferences] = useState([
    {
      id: 1,
      name: 'ICML 2024',
      description: 'International Conference on Machine Learning',
      date: 'July 21-27, 2024',
      location: 'Vienna, Austria',
      deadline: 'February 1, 2024',
      isLive: true,
      members: 245,
      joined: false
    },
    {
      id: 2,
      name: 'NeurIPS 2024',
      description: 'Conference on Neural Information Processing Systems',
      date: 'December 9-15, 2024',
      location: 'Vancouver, Canada',
      deadline: 'May 23, 2024',
      isLive: false,
      members: 189,
      joined: false
    },
    {
      id: 3,
      name: 'CVPR 2024',
      description: 'Conference on Computer Vision and Pattern Recognition',
      date: 'June 17-21, 2024',
      location: 'Seattle, USA',
      deadline: 'November 15, 2023',
      isLive: true,
      members: 312,
      joined: true
    }
  ]);
  const [papers, setPapers] = useState([
    {
      id: 1,
      title: 'Machine Learning in Healthcare',
      author: 'Pavan Bhargav Borra',
      conference: 'ICML 2024',
      status: 'Under Review',
      submissionDate: '2024-01-15',
      file: 'ml_healthcare.pdf'
    },
    {
      id: 2,
      title: 'Deep Learning Advances in NLP',
      author: 'Sarah Johnson',
      conference: 'NeurIPS 2024',
      status: 'Accepted',
      submissionDate: '2024-01-10',
      file: 'nlp_deep_learning.pdf'
    },
    {
      id: 3,
      title: 'Quantum Computing Applications',
      author: 'Michael Chen',
      conference: 'ICML 2024',
      status: 'Rejected',
      submissionDate: '2024-01-12',
      file: 'quantum_computing.pdf'
    }
  ]);
  const [reviewers, setReviewers] = useState([
    { id: 1, name: 'Dr. John Smith', email: 'john@university.edu', expertise: 'Machine Learning', assignedPapers: 3 },
    { id: 2, name: 'Dr. Emily Davis', email: 'emily@university.edu', expertise: 'NLP', assignedPapers: 2 },
    { id: 3, name: 'Dr. Robert Wilson', email: 'robert@university.edu', expertise: 'Computer Vision', assignedPapers: 4 }
  ]);
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice Johnson', email: 'alice@email.com', role: 'Participant', status: 'Approved', registrationDate: '2024-01-15' },
    { id: 2, name: 'Bob Smith', email: 'bob@email.com', role: 'Participant', status: 'Pending', registrationDate: '2024-01-16' },
    { id: 3, name: 'Carol White', email: 'carol@email.com', role: 'Reviewer', status: 'Approved', registrationDate: '2024-01-14' }
  ]);
  const [registrations, setRegistrations] = useState([
    { id: 1, name: 'Alice Johnson', conference: 'ICML 2024', email: 'alice@email.com', payment: 'Paid', amount: 299, date: '2024-01-15' },
    { id: 2, name: 'Bob Smith', conference: 'NeurIPS 2024', email: 'bob@email.com', payment: 'Pending', amount: 399, date: '2024-01-16' },
    { id: 3, name: 'Carol White', conference: 'ICML 2024', email: 'carol@email.com', payment: 'Paid', amount: 299, date: '2024-01-14' }
  ]);
  const [sessions, setSessions] = useState([
    { id: 1, name: 'Machine Learning Fundamentals', time: '9:00 AM - 10:30 AM', room: 'Hall A', papers: ['Paper 1', 'Paper 2'] },
    { id: 2, name: 'Deep Learning Applications', time: '11:00 AM - 12:30 PM', room: 'Hall B', papers: ['Paper 3', 'Paper 4'] }
  ]);
  const [showCreateConference, setShowCreateConference] = useState(false);
  const [newConference, setNewConference] = useState({
    name: '',
    description: '',
    date: '',
    location: '',
    deadline: ''
  });

  // Generate random math captcha
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let answer;
    
    switch(operation) {
      case '+': answer = num1 + num2; break;
      case '-': answer = num1 - num2; break;
      case '*': answer = num1 * num2; break;
      default: answer = num1 + num2;
    }
    
    setCaptcha({
      question: `${num1} ${operation} ${num2} = ?`,
      answer: answer,
      userAnswer: ''
    });
  };

  // Initialize captcha on component mount
  React.useEffect(() => {
    generateCaptcha();
  }, []);

  // Handle joining a conference
  const handleJoinConference = (conferenceId) => {
    setConferences(conferences.map(conf => 
      conf.id === conferenceId 
        ? { ...conf, joined: true, members: conf.members + 1 }
        : conf
    ));
    alert('Successfully joined the conference!');
  };

  // Handle creating a new conference
  const handleCreateConference = () => {
    if (!newConference.name || !newConference.description || !newConference.date || !newConference.location || !newConference.deadline) {
      alert('Please fill all fields');
      return;
    }
    
    const conference = {
      id: conferences.length + 1,
      ...newConference,
      isLive: false,
      members: 0,
      joined: false
    };
    
    setConferences([...conferences, conference]);
    setNewConference({ name: '', description: '', date: '', location: '', deadline: '' });
    setShowCreateConference(false);
    alert('Conference created successfully!');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Validate captcha
    if (parseInt(captcha.userAnswer) !== captcha.answer) {
      setError('Incorrect captcha answer. Please try again.');
      setLoading(false);
      generateCaptcha(); // Generate new captcha on wrong answer
      return;
    }
    
    setTimeout(() => {
      if (loginType === 'admin' && formData.email && formData.password) {
        setCurrentUser({ email: formData.email, role: 'admin', name: 'Admin User' });
        setActiveSection('admin-dashboard');
      } else if (loginType === 'participant' && formData.email && formData.password) {
        setCurrentUser({ email: formData.email, role: 'participant', name: 'Participant User' });
        setActiveSection('participant-dashboard');
      } else {
        setError('Please enter email and password');
      }
      setLoading(false);
    }, 1500);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveSection('home');
    setFormData({ email: '', password: '' });
  };

  const renderNavigation = () => (
    <nav style={{ 
      background: 'rgba(255,255,255,0.98)', 
      backdropFilter: 'blur(20px)', 
      borderBottom: '1px solid rgba(0,0,0,0.05)', 
      padding: '1rem 0', 
      position: 'sticky', 
      top: 0, 
      zIndex: 1000, 
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} onClick={() => setActiveSection('home')}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)', 
            borderRadius: '10px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
          }}
          >
            <GraduationCap size={24} style={{ color: 'white' }} />
          </div>
          <div style={{ 
            fontSize: '1.8rem', 
            fontWeight: '800', 
            background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)', 
            backgroundClip: 'text', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            transition: 'all 0.3s ease'
          }}>
            Conference Hub
          </div>
        </div>
        
        {currentUser ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(102, 126, 234, 0.1)', borderRadius: '25px' }}>
              <UserCheck size={18} style={{ color: '#667eea' }} />
              <span style={{ color: '#666', fontWeight: '500' }}>{currentUser.name}</span>
            </div>
            <button 
              onClick={handleLogout} 
              style={{ 
                background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)', 
                color: 'white', 
                border: 'none', 
                padding: '0.5rem 1rem', 
                borderRadius: '25px', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(220, 53, 69, 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(220, 53, 69, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(220, 53, 69, 0.3)';
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              onClick={() => { setLoginType('admin'); setActiveSection('login'); }} 
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                color: 'white', 
                border: 'none', 
                padding: '0.75rem 1.5rem', 
                borderRadius: '25px', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
              }}
            >
              <Shield size={16} />
              Admin Portal
            </button>
            <button 
              onClick={() => { setLoginType('participant'); setActiveSection('login'); }} 
              style={{ 
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)', 
                color: 'white', 
                border: 'none', 
                padding: '0.75rem 1.5rem', 
                borderRadius: '25px', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(40, 167, 69, 0.3)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(40, 167, 69, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(40, 167, 69, 0.3)';
              }}
            >
              <GraduationCap size={16} />
              Participant Portal
            </button>
          </div>
        )}
      </div>
    </nav>
  );

  const renderLogin = () => (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '20px', 
      background: loginType === 'admin' ? 
        'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' : 
        'linear-gradient(135deg, #4ECDC4 0%, #44A08D 50%, #f093fb 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Beautiful floating background elements */}
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '10%',
        left: '10%',
        filter: 'blur(40px)'
      }} />
      <div style={{
        position: 'absolute',
        width: '250px',
        height: '250px',
        background: 'radial-gradient(circle, rgba(240, 147, 251, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '60%',
        right: '15%',
        filter: 'blur(40px)'
      }} />
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(78, 205, 196, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        bottom: '10%',
        left: '30%',
        filter: 'blur(40px)'
      }} />
      
      <div style={{ 
        background: 'rgba(255,255,255,0.95)', 
        backdropFilter: 'blur(20px)',
        borderRadius: '24px', 
        boxShadow: '0 30px 60px rgba(0,0,0,0.15)', 
        overflow: 'hidden', 
        width: '100%', 
        maxWidth: '500px',
        border: '1px solid rgba(255,255,255,0.3)',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ 
          background: loginType === 'admin' ? 
            'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' : 
            'linear-gradient(135deg, #4ECDC4 0%, #44A08D 50%, #f093fb 100%)', 
          padding: '3rem', 
          textAlign: 'center', 
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-50%',
            width: '200%',
            height: '200%',
            background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)',
            animation: 'shimmer 4s infinite'
          }} />
          <style>{`
            @keyframes shimmer {
              0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
              100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
            }
          `}</style>
          
          <div style={{ 
            width: '80px', 
            height: '80px', 
            background: 'rgba(255,255,255,0.2)', 
            borderRadius: '20px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)',
            animation: 'pulse 3s ease-in-out infinite'
          }}>
            <style>{`
              @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
              }
            `}</style>
            {loginType === 'admin' ? <Shield size={40} style={{ color: 'white' }} /> : <GraduationCap size={40} style={{ color: 'white' }} />}
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', margin: '0 0 0.5rem' }}>
            {loginType === 'admin' ? 'Admin' : 'Student'} Portal
          </h1>
          <p style={{ opacity: 0.9, margin: 0 }}>
            {loginType === 'admin' ? 'Manage conferences and papers' : 'Submit and track papers'}
          </p>
        </div>
        
        <form onSubmit={handleLogin} style={{ padding: '2.5rem' }}>
          {error && (
            <div style={{ 
              background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)', 
              border: 'none', 
              borderRadius: '12px', 
              padding: '1rem', 
              marginBottom: '1.5rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              color: 'white',
              animation: 'slideIn 0.3s ease-out'
            }}>
              <AlertCircle size={20} />
              <span style={{ fontWeight: '500' }}>{error}</span>
            </div>
          )}
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#a0aec0' }} />
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                placeholder={loginType === 'admin' ? 'admin@scholarhub.com' : 'student@scholarhub.com'} 
                required 
                style={{ 
                  width: '100%', 
                  padding: '1rem 1rem 1rem 3rem', 
                  border: '2px solid #e2e8f0', 
                  borderRadius: '12px', 
                  fontSize: '1rem',
                  background: '#f7fafc',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#a0aec0' }} />
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="password" 
                value={formData.password} 
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                placeholder="Enter your password" 
                required 
                style={{ 
                  width: '100%', 
                  padding: '1rem 3rem 1rem 3rem', 
                  border: '2px solid #e2e8f0', 
                  borderRadius: '12px', 
                  fontSize: '1rem',
                  background: '#f7fafc',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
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
                  color: '#a0aec0',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = '#667eea';
                  e.target.style.transform = 'translateY(-50%) scale(1.1)';
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#a0aec0';
                  e.target.style.transform = 'translateY(-50%) scale(1)';
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#4a5568' }}>
              Security Verification
            </label>
            <div style={{ 
              background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)', 
              padding: '1rem', 
              borderRadius: '8px', 
              marginBottom: '1rem',
              textAlign: 'center',
              border: '1px solid #dee2e6'
            }}>
              <span style={{ 
                fontSize: '1.1rem', 
                fontWeight: '600', 
                color: '#495057',
                fontFamily: 'monospace'
              }}>
                {captcha.question}
              </span>
            </div>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                value={captcha.userAnswer} 
                onChange={(e) => setCaptcha({...captcha, userAnswer: e.target.value})} 
                placeholder="Enter your answer" 
                required 
                style={{ 
                  width: '100%', 
                  padding: '1rem 1rem 1rem 3rem', 
                  border: '2px solid #e2e8f0', 
                  borderRadius: '12px', 
                  fontSize: '1rem',
                  background: '#f7fafc',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <div style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#a0aec0',
                fontSize: '1.2rem',
                fontWeight: 'bold'
              }}>
                🔒
              </div>
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading} 
            style={{ 
              width: '100%', 
              padding: '1.25rem', 
              background: loginType === 'admin' ? 
                'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)' : 
                'linear-gradient(135deg, #4ECDC4 0%, #44A08D 50%, #f093fb 100%)', 
              color: 'white', 
              border: 'none', 
              borderRadius: '12px', 
              fontSize: '1.1rem', 
              fontWeight: '700', 
              cursor: loading ? 'not-allowed' : 'pointer', 
              opacity: loading ? 0.7 : 1,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.4)';
              }
            }}
            onMouseOut={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
              }
            }}
          >
            {loading ? (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '100%'
              }}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid #ffffff',
                  borderTop: '2px solid transparent',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                {loginType === 'admin' ? <Shield size={20} /> : <GraduationCap size={20} />}
                Sign In
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );

  const renderParticipantDashboard = () => {
    
    const renderDashboardContent = () => (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
            padding: '1.5rem', 
            borderRadius: '12px', 
            color: 'white', 
            textAlign: 'center',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.3)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          onClick={() => alert('Viewing your submitted papers...')}
          >
            <FileText size={30} style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>3</div>
            <div style={{ opacity: 0.9 }}>Submitted Papers</div>
          </div>
          <div style={{ 
            background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)', 
            padding: '1.5rem', 
            borderRadius: '12px', 
            color: 'white', 
            textAlign: 'center',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(40, 167, 69, 0.3)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          onClick={() => alert('Viewing conferences you joined...')}
          >
            <Globe size={30} style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>2</div>
            <div style={{ opacity: 0.9 }}>Joined Conferences</div>
          </div>
          <div style={{ 
            background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)', 
            padding: '1.5rem', 
            borderRadius: '12px', 
            color: 'white', 
            textAlign: 'center',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 193, 7, 0.3)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          onClick={() => alert('Viewing upcoming events...')}
          >
            <Calendar size={30} style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>5</div>
            <div style={{ opacity: 0.9 }}>Upcoming Events</div>
          </div>
        </div>
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ marginBottom: '1.5rem', color: '#333' }}>Recent Activity</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ 
              padding: '1rem', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#f8f9fa';
              e.currentTarget.style.borderColor = '#667eea';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.borderColor = '#e2e8f0';
            }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <FileText size={20} style={{ color: 'white' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', color: '#333' }}>Paper Submitted</div>
                <div style={{ color: '#666', fontSize: '0.9rem' }}>Machine Learning in Healthcare - ICML 2024</div>
              </div>
              <span style={{ color: '#667eea', fontSize: '0.85rem' }}>2 days ago</span>
            </div>
            <div style={{ 
              padding: '1rem', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#f8f9fa';
              e.currentTarget.style.borderColor = '#28a745';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.borderColor = '#e2e8f0';
            }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #28a745, #20c997)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Globe size={20} style={{ color: 'white' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', color: '#333' }}>Conference Joined</div>
                <div style={{ color: '#666', fontSize: '0.9rem' }}>Successfully registered for NeurIPS 2024</div>
              </div>
              <span style={{ color: '#28a745', fontSize: '0.85rem' }}>1 week ago</span>
            </div>
          </div>
        </div>
      </div>
    );
    
    const renderSubmissionsContent = () => (
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3 style={{ color: '#333' }}>My Paper Submissions</h3>
          <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px' }}>+ New Submission</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8f9fa' }}>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Paper Title</th>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Conference</th>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Submission Date</th>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>Machine Learning in Healthcare</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>ICML 2024</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>2024-01-15</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
                <span style={{ background: '#ffc107', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.875rem' }}>Under Review</span>
              </td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
                <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', marginRight: '0.5rem' }}>View</button>
                <button style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Withdraw</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );

    const renderConferencesContent = () => {
      console.log('renderConferencesContent called');
      return (
        <div style={{ padding: '2rem', background: 'white', borderRadius: '12px' }}>
          <h2 style={{ marginBottom: '2rem', color: '#333' }}>Available Conferences</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {conferences.map(conference => (
              <div key={conference.id} style={{ 
                border: '1px solid #ddd', 
                borderRadius: '12px', 
                padding: '1.5rem',
                position: 'relative',
                transition: 'all 0.3s ease',
                boxShadow: conference.isLive ? '0 4px 20px rgba(40, 167, 69, 0.2)' : '0 2px 10px rgba(0,0,0,0.1)'
              }}>
                {conference.isLive && (
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: '#28a745',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      background: 'white',
                      borderRadius: '50%',
                      animation: 'pulse 2s infinite'
                    }} />
                    LIVE
                  </div>
                )}
                <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>{conference.name}</h3>
                <p style={{ color: '#666', marginBottom: '1rem' }}>{conference.description}</p>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
                  <strong>Date:</strong> {conference.date}<br />
                  <strong>Location:</strong> {conference.location}<br />
                  <strong>Deadline:</strong> {conference.deadline}<br />
                  <strong>Members:</strong> <span style={{ color: '#28a745', fontWeight: '600' }}>{conference.members} students</span>
                </div>
                {conference.joined ? (
                  <div style={{
                    background: '#28a745',
                    color: 'white',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    textAlign: 'center',
                    fontWeight: '600'
                  }}>
                    ✓ Joined
                  </div>
                ) : (
                  <button 
                    onClick={() => handleJoinConference(conference.id)}
                    style={{ 
                      background: '#28a745', 
                      color: 'white', 
                      border: 'none', 
                      padding: '0.75rem 1.5rem', 
                      borderRadius: '8px', 
                      width: '100%',
                      cursor: 'pointer',
                      marginTop: '1rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = '#218838';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#28a745';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    Join Conference
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    };

    const renderScheduleContent = () => (
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
        <h3 style={{ marginBottom: '2rem', color: '#333' }}>Conference Schedule</h3>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h4 style={{ color: '#333' }}>ICML 2024 - Day 1</h4>
              <span style={{ background: '#007bff', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.875rem' }}>July 21, 2024</span>
            </div>
            <div style={{ color: '#666' }}>
              <p><strong>9:00 AM - Opening Ceremony</strong></p>
              <p><strong>10:00 AM - Keynote: Future of ML</strong></p>
              <p><strong>2:00 PM - Paper Presentations</strong></p>
              <p><strong>4:00 PM - Networking Session</strong></p>
            </div>
          </div>
        </div>
      </div>
    );

    return (
      <div style={{ padding: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>Participant Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '2px solid #f0f0f0' }}>
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'submissions', label: 'My Submissions' },
            { id: 'conferences', label: 'Conferences' },
            { id: 'schedule', label: 'Schedule' }
          ].map(tab => (
            <button key={tab.id} onClick={() => {
              console.log('Tab clicked:', tab.id);
              setParticipantActiveTab(tab.id);
            }} style={{ background: 'none', border: 'none', padding: '1rem 1.5rem', cursor: 'pointer', borderBottom: participantActiveTab === tab.id ? '2px solid #007bff' : '2px solid transparent', color: participantActiveTab === tab.id ? '#007bff' : '#666', fontWeight: participantActiveTab === tab.id ? '600' : '400' }}>
              {tab.label}
            </button>
          ))}
        </div>
        {participantActiveTab === 'dashboard' && renderDashboardContent()}
        {participantActiveTab === 'submissions' && renderSubmissionsContent()}
        {participantActiveTab === 'conferences' && renderConferencesContent()}
        {participantActiveTab === 'schedule' && renderScheduleContent()}
      </div>
    );
  };

  const renderAdminDashboard = () => {
    
    const renderDashboardContent = () => (
      <>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', padding: '1.5rem', borderRadius: '12px', color: 'white', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{papers.length}</div>
            <div>Total Papers</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #28a745, #20c997)', padding: '1.5rem', borderRadius: '12px', color: 'white', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{users.length}</div>
            <div>Total Users</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #ffc107, #ff9800)', padding: '1.5rem', borderRadius: '12px', color: 'white', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{conferences.length}</div>
            <div>Conferences</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #dc3545, #c82333)', padding: '1.5rem', borderRadius: '12px', color: 'white', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{papers.filter(p => p.status === 'Under Review').length}</div>
            <div>Pending</div>
          </div>
        </div>
        
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Recent Papers</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {papers.slice(0, 3).map(paper => (
              <div key={paper.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                <div>
                  <div style={{ fontWeight: '600', color: '#333' }}>{paper.title}</div>
                  <div style={{ color: '#666', fontSize: '0.9rem' }}>{paper.author} • {paper.conference}</div>
                </div>
                <span style={{ 
                  background: paper.status === 'Accepted' ? '#28a745' : paper.status === 'Rejected' ? '#dc3545' : '#ffc107', 
                  color: 'white', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '12px', 
                  fontSize: '0.875rem' 
                }}>
                  {paper.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <h4 style={{ color: '#333', marginBottom: '1rem' }}>Quick Actions</h4>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <button onClick={() => setAdminActiveTab('conferences')} style={{ background: '#667eea', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '6px', width: '100%', cursor: 'pointer' }}>
                + Create Conference
              </button>
              <button onClick={() => setAdminActiveTab('papers')} style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '6px', width: '100%', cursor: 'pointer' }}>
                Review Papers
              </button>
              <button onClick={() => setAdminActiveTab('users')} style={{ background: '#ffc107', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '6px', width: '100%', cursor: 'pointer' }}>
                Manage Users
              </button>
            </div>
          </div>
          
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <h4 style={{ color: '#333', marginBottom: '1rem' }}>System Status</h4>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Server</span>
                <span style={{ color: '#28a745' }}>● Online</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Database</span>
                <span style={{ color: '#28a745' }}>● Connected</span>
              </div>
            </div>
          </div>
        </div>
      </>
    );

  const adminTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart size={20} /> },
    { id: 'conferences', label: 'Conferences', icon: <Calendar size={20} /> },
    { id: 'papers', label: 'Papers', icon: <FileText size={20} /> },
    { id: 'users', label: 'Users', icon: <Users size={20} /> },
    { id: 'account', label: 'Account', icon: <Settings size={20} /> }
  ];

    return (
      <div style={{ padding: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '2px solid #f0f0f0' }}>
          {adminTabs.map(tab => (
            <button key={tab.id} onClick={() => setAdminActiveTab(tab.id)} style={{ background: 'none', border: 'none', padding: '1rem 1.5rem', cursor: 'pointer', borderBottom: adminActiveTab === tab.id ? '2px solid #007bff' : '2px solid transparent', color: adminActiveTab === tab.id ? '#007bff' : '#666', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: adminActiveTab === tab.id ? '600' : '400' }}>
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        {adminActiveTab === 'dashboard' && renderDashboardContent()}
        {adminActiveTab === 'conferences' && (
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 style={{ color: '#333' }}>Conference Management</h3>
              <button 
                onClick={() => setShowCreateConference(true)}
                style={{ 
                  background: '#28a745', 
                  color: 'white', 
                  border: 'none', 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#218838';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = '#28a745';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <Plus size={16} />
                Create New Conference
              </button>
            </div>

            {showCreateConference && (
              <div style={{
                background: '#f8f9fa',
                padding: '2rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                border: '2px solid #e9ecef'
              }}>
                <h4 style={{ marginBottom: '1.5rem', color: '#333' }}>Create New Conference</h4>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <input
                    type="text"
                    placeholder="Conference Name"
                    value={newConference.name}
                    onChange={(e) => setNewConference({...newConference, name: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px' }}
                  />
                  <textarea
                    placeholder="Description"
                    value={newConference.description}
                    onChange={(e) => setNewConference({...newConference, description: e.target.value})}
                    style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', minHeight: '80px' }}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <input
                      type="text"
                      placeholder="Date (e.g., July 21-27, 2024)"
                      value={newConference.date}
                      onChange={(e) => setNewConference({...newConference, date: e.target.value})}
                      style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px' }}
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={newConference.location}
                      onChange={(e) => setNewConference({...newConference, location: e.target.value})}
                      style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px' }}
                    />
                    <input
                      type="text"
                      placeholder="Deadline"
                      value={newConference.deadline}
                      onChange={(e) => setNewConference({...newConference, deadline: e.target.value})}
                      style={{ padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px' }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                      onClick={handleCreateConference}
                      style={{ 
                        background: '#28a745', 
                        color: 'white', 
                        border: 'none', 
                        padding: '0.75rem 1.5rem', 
                        borderRadius: '6px',
                        cursor: 'pointer'
                      }}
                    >
                      Create Conference
                    </button>
                    <button
                      onClick={() => setShowCreateConference(false)}
                      style={{ 
                        background: '#6c757d', 
                        color: 'white', 
                        border: 'none', 
                        padding: '0.75rem 1.5rem', 
                        borderRadius: '6px',
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
              {conferences.map(conference => (
                <div key={conference.id} style={{ 
                  border: '1px solid #ddd', 
                  borderRadius: '12px', 
                  padding: '1.5rem',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  boxShadow: conference.isLive ? '0 4px 20px rgba(40, 167, 69, 0.2)' : '0 2px 10px rgba(0,0,0,0.1)'
                }}>
                  {conference.isLive && (
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: '#28a745',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: 'white',
                        borderRadius: '50%',
                        animation: 'pulse 2s infinite'
                      }} />
                      LIVE
                    </div>
                  )}
                  <h4 style={{ color: '#333', marginBottom: '1rem' }}>{conference.name}</h4>
                  <p style={{ color: '#666', marginBottom: '1rem' }}>{conference.description}</p>
                  <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
                    <strong>Date:</strong> {conference.date}<br />
                    <strong>Location:</strong> {conference.location}<br />
                    <strong>Deadline:</strong> {conference.deadline}<br />
                    <strong>Members:</strong> <span style={{ color: '#28a745', fontWeight: '600' }}>{conference.members} students</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button 
                      onClick={() => alert(`Editing ${conference.name}...`)}
                      style={{ 
                        background: '#007bff', 
                        color: 'white', 
                        border: 'none', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.875rem'
                      }}
                    >
                      <Edit size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
                      Edit
                    </button>
                    <button 
                      onClick={() => alert(`Viewing details for ${conference.name}...`)}
                      style={{ 
                        background: '#28a745', 
                        color: 'white', 
                        border: 'none', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.875rem'
                      }}
                    >
                      <Eye size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
                      View Details
                    </button>
                    <button 
                      onClick={() => {
                        setConferences(conferences.map(conf => 
                          conf.id === conference.id 
                            ? { ...conf, isLive: !conf.isLive }
                            : conf
                        ));
                        alert(`${conference.name} is now ${conference.isLive ? 'offline' : 'live'}!`);
                      }}
                      style={{ 
                        background: conference.isLive ? '#dc3545' : '#ffc107', 
                        color: 'white', 
                        border: 'none', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.875rem'
                      }}
                    >
                      {conference.isLive ? 'Go Offline' : 'Go Live'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {adminActiveTab === 'papers' && (
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#333' }}>Paper Management</h3>
              <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px' }}>
                + Add Paper
              </button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {papers.map(paper => (
                <div key={paper.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <div>
                      <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>{paper.title}</h4>
                      <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>{paper.author} • {paper.conference}</p>
                    </div>
                    <span style={{ 
                      background: paper.status === 'Accepted' ? '#28a745' : paper.status === 'Rejected' ? '#dc3545' : '#ffc107', 
                      color: 'white', 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '12px', 
                      fontSize: '0.875rem' 
                    }}>
                      {paper.status}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', fontSize: '0.875rem' }}>View</button>
                    <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', fontSize: '0.875rem' }}>Assign Reviewer</button>
                    <button style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', fontSize: '0.875rem' }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {adminActiveTab === 'reviewers' && (
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '2rem', color: '#333' }}>Reviewer Management</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Dr. Alan Turing</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Expertise: Machine Learning, AI Ethics</p>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Papers Reviewed: 45</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>View Profile</button>
                  <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Assign Papers</button>
                </div>
              </div>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Dr. Ada Lovelace</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Expertise: Computer Science, Algorithms</p>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Papers Reviewed: 38</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>View Profile</button>
                  <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Assign Papers</button>
                </div>
              </div>
            </div>
            <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', marginTop: '2rem' }}>+ Add New Reviewer</button>
          </div>
        )}
        {adminActiveTab === 'schedule' && (
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '2rem', color: '#333' }}>Conference Schedule Management</h3>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ color: '#333' }}>ICML 2024 - Day 1</h4>
                  <span style={{ background: '#007bff', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.875rem' }}>July 21, 2024</span>
                </div>
                <div style={{ color: '#666', marginBottom: '1rem' }}>
                  <p><strong>9:00 AM - Opening Ceremony</strong></p>
                  <p><strong>10:00 AM - Keynote: Future of ML</strong></p>
                  <p><strong>2:00 PM - Paper Presentations</strong></p>
                  <p><strong>4:00 PM - Networking Session</strong></p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Edit Schedule</button>
                  <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Add Session</button>
                </div>
              </div>
              
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ color: '#333' }}>NeurIPS 2024 - Day 1</h4>
                  <span style={{ background: '#28a745', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.875rem' }}>December 9, 2024</span>
                </div>
                <div style={{ color: '#666', marginBottom: '1rem' }}>
                  <p><strong>8:30 AM - Registration</strong></p>
                  <p><strong>9:30 AM - Welcome Address</strong></p>
                  <p><strong>10:00 AM - Tutorial Sessions</strong></p>
                  <p><strong>3:00 PM - Workshop Sessions</strong></p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Edit Schedule</button>
                  <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Add Session</button>
                </div>
              </div>
            </div>
            <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', marginTop: '2rem' }}>+ Create New Schedule</button>
          </div>
        )}
        {adminActiveTab === 'users' && (
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#333' }}>User Management</h3>
              <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px' }}>
                + Add User
              </button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {users.map(user => (
                <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#333' }}>{user.name}</div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>{user.email}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ 
                      background: user.role === 'Admin' ? '#dc3545' : user.role === 'Reviewer' ? '#ffc107' : '#28a745', 
                      color: 'white', 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '12px', 
                      fontSize: '0.875rem' 
                    }}>
                      {user.role}
                    </span>
                    <span style={{ 
                      background: user.status === 'Approved' ? '#28a745' : '#ffc107', 
                      color: 'white', 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '12px', 
                      fontSize: '0.875rem' 
                    }}>
                      {user.status}
                    </span>
                    <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', fontSize: '0.875rem' }}>Edit</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {adminActiveTab === 'registrations' && (
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '2rem', color: '#333' }}>Registration & Payments</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px' }}>
                  <FileCheck size={16} style={{ marginRight: '0.5rem' }} />
                  Confirm Payment
                </button>
                <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px' }}>
                  <Download size={16} style={{ marginRight: '0.5rem' }} />
                  Download Attendee List
                </button>
              </div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8f9fa' }}>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Conference</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Email</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Payment Status</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Amount</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Date</th>
                  <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map(reg => (
                  <tr key={reg.id}>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{reg.name}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{reg.conference}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{reg.email}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
                      <span style={{ 
                        background: reg.payment === 'Paid' ? '#28a745' : '#ffc107', 
                        color: 'white', 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '12px', 
                        fontSize: '0.875rem' 
                      }}>
                        {reg.payment}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>${reg.amount}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>{reg.date}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #ddd' }}>
                      <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', marginRight: '0.5rem' }}>View</button>
                      <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px' }}>Generate Invoice</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {adminActiveTab === 'communication' && (
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '2rem', color: '#333' }}>Communication</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Send Email to Participants</h4>
                <textarea placeholder="Compose your message to participants..." style={{ width: '100%', height: '100px', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '1rem' }} />
                <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px', width: '100%' }}>
                  <Mail size={16} style={{ marginRight: '0.5rem' }} />
                  Send to Participants
                </button>
              </div>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Send Email to Reviewers</h4>
                <textarea placeholder="Compose your message to reviewers..." style={{ width: '100%', height: '100px', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '1rem' }} />
                <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px', width: '100%' }}>
                  <Mail size={16} style={{ marginRight: '0.5rem' }} />
                  Send to Reviewers
                </button>
              </div>
            </div>
            <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem' }}>
              <h4 style={{ color: '#333', marginBottom: '1rem' }}>Send Announcement</h4>
              <input type="text" placeholder="Announcement title" style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '1rem' }} />
              <textarea placeholder="Announcement content..." style={{ width: '100%', height: '120px', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', marginBottom: '1rem' }} />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{ background: '#ffc107', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px' }}>
                  <Zap size={16} style={{ marginRight: '0.5rem' }} />
                  Send Announcement
                </button>
                <button style={{ background: '#6c757d', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px' }}>
                  Upload Notice
                </button>
              </div>
            </div>
          </div>
        )}
        {adminActiveTab === 'reports' && (
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '2rem', color: '#333' }}>Reports & Export</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                <FileText size={40} style={{ color: '#667eea', marginBottom: '1rem' }} />
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Export Paper List</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Download all papers in CSV format</p>
                <button style={{ background: '#667eea', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px', width: '100%' }}>
                  <Download size={16} style={{ marginRight: '0.5rem' }} />
                  Export CSV
                </button>
              </div>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                <BarChart size={40} style={{ color: '#28a745', marginBottom: '1rem' }} />
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Conference Report</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Generate comprehensive conference statistics</p>
                <button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px', width: '100%' }}>
                  <TrendingUp size={16} style={{ marginRight: '0.5rem' }} />
                  Generate Report
                </button>
              </div>
              <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                <Users size={40} style={{ color: '#ffc107', marginBottom: '1rem' }} />
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Review Report</h4>
                <p style={{ color: '#666', marginBottom: '1rem' }}>Download detailed review statistics</p>
                <button style={{ background: '#ffc107', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px', width: '100%' }}>
                  <FileCheck size={16} style={{ marginRight: '0.5rem' }} />
                  Download Report
                </button>
              </div>
            </div>
          </div>
        )}
        {adminActiveTab === 'account' && (
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#333' }}>Account Settings</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
              <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1rem' }}>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Profile</h4>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem', color: '#666' }}>Name</label>
                    <input type="text" value="Admin User" readOnly style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem', color: '#666' }}>Email</label>
                    <input type="email" value="admin@conferencehub.com" readOnly style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                  </div>
                  <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', width: '100%' }}>
                    Edit Profile
                  </button>
                </div>
              </div>
              <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1rem' }}>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Security</h4>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem', color: '#666' }}>Current Password</label>
                    <input type="password" placeholder="Enter current password" style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem', color: '#666' }}>New Password</label>
                    <input type="password" placeholder="Enter new password" style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
                  </div>
                  <button style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', width: '100%' }}>
                    Change Password
                  </button>
                </div>
              </div>
            </div>
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <button onClick={handleLogout} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: '6px' }}>
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderHome = () => (
    <div>
      <section style={{ 
        padding: '8rem 20px', 
        textAlign: 'center', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white', 
        position: 'relative', 
        overflow: 'hidden',
        minHeight: '100vh'
      }}>
        <div style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.3
        }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              background: 'rgba(255,255,255,0.2)', 
              borderRadius: '20px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 2rem',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <Award size={40} style={{ color: 'white' }} />
            </div>
            <h1 style={{ 
              fontSize: '4.5rem', 
              marginBottom: '1.5rem', 
              fontWeight: '900',
              lineHeight: '1.1',
              textShadow: '0 4px 20px rgba(0,0,0,0.2)'
            }}>
              Conference Hub
            </h1>
            <p style={{ 
              fontSize: '1.5rem', 
              marginBottom: '3rem', 
              opacity: 0.95, 
              maxWidth: '800px', 
              margin: '0 auto 3rem', 
              lineHeight: '1.6', 
              fontWeight: '300',
              textShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              Empowering Academic Excellence Through Intelligent Conference Management
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '4rem' }}>
            <button 
              onClick={() => { setLoginType('admin'); setActiveSection('login'); }} 
              style={{ 
                background: 'rgba(255,255,255,0.95)', 
                color: '#667eea', 
                border: 'none', 
                padding: '1.5rem 3rem', 
                borderRadius: '50px', 
                cursor: 'pointer', 
                fontSize: '1.2rem', 
                fontWeight: '700', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)', 
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-5px) scale(1.05)';
                e.target.style.boxShadow = '0 30px 60px rgba(0,0,0,0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
              }}
            >
              <Shield size={20} />
              Admin Portal
            </button>
            <button 
              onClick={() => { setLoginType('participant'); setActiveSection('login'); }} 
              style={{ 
                background: 'transparent', 
                border: '2px solid rgba(255,255,255,0.8)', 
                color: 'white', 
                padding: '1.5rem 3rem', 
                borderRadius: '50px', 
                cursor: 'pointer', 
                fontSize: '1.2rem', 
                fontWeight: '700', 
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-5px) scale(1.05)';
                e.target.style.background = 'rgba(255,255,255,0.1)';
                e.target.style.borderColor = 'rgba(255,255,255,1)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.background = 'transparent';
                e.target.style.borderColor = 'rgba(255,255,255,0.8)';
              }}
            >
              <GraduationCap size={20} />
              Participant Portal
            </button>
          </div>
        </div>
      </section>
      
      <section style={{ padding: '6rem 20px', background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '3rem', color: '#2c3e50', fontWeight: '800' }}>
            Trusted by Academic Leaders Worldwide
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { number: "1000+", label: "Active Conferences", icon: <Globe size={32} />, color: '#667eea', description: "Global academic events" },
              { number: "100K+", label: "Research Papers", icon: <BookOpen size={32} />, color: '#28a745', description: "Peer-reviewed publications" },
              { number: "25K+", label: "Expert Reviewers", icon: <Users2 size={32} />, color: '#ffc107', description: "Qualified academic reviewers" },
              { number: "99.9%", label: "Uptime Guarantee", icon: <Zap size={32} />, color: '#17a2b8', description: "Reliable platform performance" }
            ].map((stat, index) => (
              <div key={index} style={{ 
                textAlign: 'center', 
                padding: '2.5rem', 
                background: 'white', 
                borderRadius: '20px', 
                border: '1px solid rgba(0,0,0,0.05)', 
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 
                cursor: 'pointer', 
                position: 'relative', 
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
              }}
              >
                <div style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  right: 0, 
                  height: '4px', 
                  background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)`,
                }} />
                <div style={{ 
                  fontSize: '3rem', 
                  marginBottom: '1rem', 
                  color: stat.color,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: stat.color, marginBottom: '0.5rem' }}>{stat.number}</div>
                <div style={{ color: '#7f8c8d', fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>{stat.label}</div>
                <div style={{ color: '#95a5a6', fontSize: '0.9rem' }}>{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section style={{ padding: '6rem 20px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#2c3e50', fontWeight: '800' }}>
            Why Choose Conference Hub?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            {[
              { icon: <Target size={40} />, title: "Smart Paper Management", description: "AI-powered paper submission and review system" },
              { icon: <Clock size={40} />, title: "Real-time Collaboration", description: "Connect with researchers worldwide instantly" },
              { icon: <CheckCircle size={40} />, title: "Quality Assurance", description: "Rigorous peer-review process maintained" }
            ].map((feature, index) => (
              <div key={index} style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                  borderRadius: '20px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  color: 'white'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#2c3e50' }}>{feature.title}</h3>
                <p style={{ color: '#7f8c8d', lineHeight: '1.6' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'home': return renderHome();
      case 'login': return renderLogin();
      case 'admin-dashboard': return renderAdminDashboard();
      case 'participant-dashboard': return renderParticipantDashboard();
      default: return renderHome();
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {renderNavigation()}
      {renderContent()}
      <footer style={{ 
        background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)', 
        color: 'white', 
        padding: '3rem 20px 1.5rem', 
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Ccircle cx="20" cy="20" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.5
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ 
              width: '30px', 
              height: '30px', 
              background: 'rgba(255,255,255,0.2)', 
              borderRadius: '8px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center'
            }}>
              <Award size={16} style={{ color: 'white' }} />
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>Conference Hub</span>
          </div>
          <p style={{ opacity: 0.8, marginBottom: '1rem' }}>© 2024 Conference Hub. Empowering Academic Excellence.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', fontSize: '0.9rem', opacity: 0.7 }}>
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SimpleAllInOne;

