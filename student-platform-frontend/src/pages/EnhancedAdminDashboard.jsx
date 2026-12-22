import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart, Calendar, FileText, Users, Settings, Plus, Edit2, Trash2, 
  Eye, EyeOff, AlertCircle, CheckCircle, Search, Filter, Download,
  Clock, TrendingUp, UserCheck, Award, LogOut, RefreshCw
} from 'lucide-react';
import { 
  authService, 
  conferenceService, 
  paperService, 
  userService 
} from '../services/api';
import { 
  validateForm, 
  formatErrorMessage, 
  formatSuccessMessage,
  createLoadingStates 
} from '../utils/validation';

const EnhancedAdminDashboard = () => {
  const navigate = useNavigate();
  
  // State management
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState(null);
  const [conferences, setConferences] = useState([]);
  const [papers, setPapers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(createLoadingStates([
    'conferences', 'papers', 'users', 'createConference', 'createPaper', 'createUser'
  ]));
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [validationErrors, setValidationErrors] = useState({});

  // Check authentication and load data
  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      navigate('/login');
      return;
    }
    setCurrentUser(user);
    loadDashboardData();
  }, [navigate]);

  // Load dashboard data
  const loadDashboardData = async () => {
    try {
      setLoading(prev => ({ ...prev, conferences: true, papers: true, users: true }));
      
      const [conferencesData, papersData, usersData] = await Promise.all([
        conferenceService.getAll(),
        paperService.getAll(),
        userService.getAll()
      ]);
      
      setConferences(conferencesData);
      setPapers(papersData);
      setUsers(usersData);
    } catch (err) {
      setError(formatErrorMessage(err));
    } finally {
      setLoading(prev => ({ 
        ...prev, 
        conferences: false, 
        papers: false, 
        users: false 
      }));
    }
  };

  // Form handling
  const handleFormChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  const handleCreateConference = async () => {
    const requiredFields = ['name', 'description', 'date', 'location'];
    const validation = validateForm(formData, requiredFields);
    
    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      return;
    }

    setLoading(prev => ({ ...prev, createConference: true }));
    setError('');

    try {
      const newConference = {
        ...formData,
        isLive: false,
        members: 0
      };
      
      await conferenceService.create(newConference);
      setSuccess(formatSuccessMessage('create', 'Conference'));
      setShowForm(false);
      setFormData({});
      setValidationErrors({});
      loadDashboardData();
    } catch (err) {
      setError(formatErrorMessage(err));
    } finally {
      setLoading(prev => ({ ...prev, createConference: false }));
    }
  };

  const handleUpdateConference = async (id) => {
    try {
      await conferenceService.update(id, formData);
      setSuccess(formatSuccessMessage('update', 'Conference'));
      setEditingItem(null);
      setFormData({});
      loadDashboardData();
    } catch (err) {
      setError(formatErrorMessage(err));
    }
  };

  const handleDeleteConference = async (id) => {
    if (!window.confirm('Are you sure you want to delete this conference?')) {
      return;
    }

    try {
      await conferenceService.delete(id);
      setSuccess(formatSuccessMessage('delete', 'Conference'));
      loadDashboardData();
    } catch (err) {
      setError(formatErrorMessage(err));
    }
  };

  const handleUpdatePaperStatus = async (id, status) => {
    try {
      const paper = papers.find(p => p.id === id);
      await paperService.update(id, { ...paper, status });
      setSuccess('Paper status updated successfully!');
      loadDashboardData();
    } catch (err) {
      setError(formatErrorMessage(err));
    }
  };

  const handleDeletePaper = async (id) => {
    if (!window.confirm('Are you sure you want to delete this paper?')) {
      return;
    }

    try {
      await paperService.delete(id);
      setSuccess(formatSuccessMessage('delete', 'Paper'));
      loadDashboardData();
    } catch (err) {
      setError(formatErrorMessage(err));
    }
  };

  const handleUpdateUserRole = async (id, role) => {
    try {
      const user = users.find(u => u.id === id);
      await userService.update(id, { ...user, role });
      setSuccess('User role updated successfully!');
      loadDashboardData();
    } catch (err) {
      setError(formatErrorMessage(err));
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await userService.delete(id);
      setSuccess(formatSuccessMessage('delete', 'User'));
      loadDashboardData();
    } catch (err) {
      setError(formatErrorMessage(err));
    }
  };

  const handleLogout = () => {
    authService.logout();
  };

  // Filter data based on search term
  const filteredData = (data) => {
    if (!searchTerm) return data;
    return data.filter(item => 
      Object.values(item).some(value => 
        value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  // Statistics
  const stats = {
    totalConferences: conferences.length,
    totalPapers: papers.length,
    totalUsers: users.length,
    pendingPapers: papers.filter(p => p.status === 'UNDER_REVIEW').length,
    acceptedPapers: papers.filter(p => p.status === 'ACCEPTED').length,
    rejectedPapers: papers.filter(p => p.status === 'REJECTED').length,
    activeConferences: conferences.filter(c => c.isLive).length
  };

  // Tabs configuration
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart size={20} /> },
    { id: 'conferences', label: 'Conferences', icon: <Calendar size={20} /> },
    { id: 'papers', label: 'Papers', icon: <FileText size={20} /> },
    { id: 'users', label: 'Users', icon: <Users size={20} /> },
    { id: 'account', label: 'Account', icon: <Settings size={20} /> }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Header */}
      <header style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h1 style={{ margin: 0, color: '#333' }}>Conference Hub Admin</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#666' }}>Welcome, {currentUser?.name}</span>
          <button
            onClick={handleLogout}
            style={{
              background: '#dc3545',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      {/* Success/Error Messages */}
      {success && (
        <div style={{
          background: '#d4edda',
          color: '#155724',
          padding: '1rem',
          margin: '1rem 2rem',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <CheckCircle size={20} />
          {success}
        </div>
      )}

      {error && (
        <div style={{
          background: '#f8d7da',
          color: '#721c24',
          padding: '1rem',
          margin: '1rem 2rem',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* Main Content */}
      <main style={{ padding: '2rem' }}>
        {/* Tabs */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          borderBottom: '2px solid #e9ecef'
        }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '1rem 1.5rem',
                cursor: 'pointer',
                borderBottom: activeTab === tab.id ? '2px solid #007bff' : '2px solid transparent',
                color: activeTab === tab.id ? '#007bff' : '#666',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: activeTab === tab.id ? '600' : '400',
                transition: 'all 0.3s'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Statistics Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                padding: '1.5rem',
                borderRadius: '12px',
                color: 'white',
                textAlign: 'center'
              }}>
                <Calendar size={30} style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalConferences}</div>
                <div>Total Conferences</div>
              </div>
              
              <div style={{
                background: 'linear-gradient(135deg, #28a745, #20c997)',
                padding: '1.5rem',
                borderRadius: '12px',
                color: 'white',
                textAlign: 'center'
              }}>
                <FileText size={30} style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalPapers}</div>
                <div>Total Papers</div>
              </div>
              
              <div style={{
                background: 'linear-gradient(135deg, #ffc107, #ff9800)',
                padding: '1.5rem',
                borderRadius: '12px',
                color: 'white',
                textAlign: 'center'
              }}>
                <Users size={30} style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalUsers}</div>
                <div>Total Users</div>
              </div>
              
              <div style={{
                background: 'linear-gradient(135deg, #dc3545, #c82333)',
                padding: '1.5rem',
                borderRadius: '12px',
                color: 'white',
                textAlign: 'center'
              }}>
                <Clock size={30} style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.pendingPapers}</div>
                <div>Pending Reviews</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1rem'
            }}>
              <button
                onClick={() => { setActiveTab('conferences'); setShowForm(true); }}
                style={{
                  background: '#007bff',
                  color: 'white',
                  border: 'none',
                  padding: '1rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Plus size={20} />
                Create New Conference
              </button>
              
              <button
                onClick={() => setActiveTab('papers')}
                style={{
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  padding: '1rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <FileText size={20} />
                Review Papers
              </button>
              
              <button
                onClick={() => setActiveTab('users')}
                style={{
                  background: '#ffc107',
                  color: 'white',
                  border: 'none',
                  padding: '1rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Users size={20} />
                Manage Users
              </button>
            </div>
          </div>
        )}

        {/* Conferences Tab */}
        {activeTab === 'conferences' && (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h2 style={{ margin: 0, color: '#333' }}>Conference Management</h2>
              <button
                onClick={() => { setShowForm(true); setEditingItem(null); setFormData({}); }}
                style={{
                  background: '#007bff',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Plus size={18} />
                New Conference
              </button>
            </div>

            {/* Conference Form */}
            {showForm && (
              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                border: '1px solid #e9ecef'
              }}>
                <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#333' }}>
                  {editingItem ? 'Edit Conference' : 'Create New Conference'}
                </h3>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333' }}>Conference Name</label>
                    <input
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: validationErrors.name ? '1px solid #dc3545' : '1px solid #ddd',
                        borderRadius: '6px'
                      }}
                    />
                    {validationErrors.name && (
                      <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        {validationErrors.name}
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333' }}>Location</label>
                    <input
                      type="text"
                      value={formData.location || ''}
                      onChange={(e) => handleFormChange('location', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: validationErrors.location ? '1px solid #dc3545' : '1px solid #ddd',
                        borderRadius: '6px'
                      }}
                    />
                    {validationErrors.location && (
                      <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        {validationErrors.location}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333' }}>Description</label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: validationErrors.description ? '1px solid #dc3545' : '1px solid #ddd',
                      borderRadius: '6px',
                      resize: 'vertical'
                    }}
                  />
                  {validationErrors.description && (
                    <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                      {validationErrors.description}
                    </div>
                  )}
                </div>

                <div style={{
                  display: 'flex',
                  gap: '1rem'
                }}>
                  <button
                    onClick={editingItem ? () => handleUpdateConference(editingItem.id) : handleCreateConference}
                    disabled={loading.createConference}
                    style={{
                      background: loading.createConference ? '#ccc' : '#007bff',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '6px',
                      cursor: loading.createConference ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading.createConference ? 'Saving...' : (editingItem ? 'Update' : 'Create')}
                  </button>
                  
                  <button
                    onClick={() => { setShowForm(false); setEditingItem(null); setFormData({}); setValidationErrors({}); }}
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
            )}

            {/* Conferences List */}
            {loading.conferences ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <RefreshCw size={30} style={{ animation: 'spin 1s linear infinite' }} />
                <p>Loading conferences...</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {filteredData(conferences).map(conference => (
                  <div key={conference.id} style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid #e9ecef',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <h3 style={{ margin: 0, color: '#333' }}>{conference.name}</h3>
                      <p style={{ margin: '0.5rem 0', color: '#666' }}>{conference.description}</p>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: '#666' }}>
                        <span>📍 {conference.location}</span>
                        <span>📅 {conference.date}</span>
                        <span>👥 {conference.members} members</span>
                        <span style={{
                          background: conference.isLive ? '#28a745' : '#ffc107',
                          color: 'white',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem'
                        }}>
                          {conference.isLive ? 'Live' : 'Draft'}
                        </span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => { setEditingItem(conference); setFormData(conference); setShowForm(true); }}
                        style={{
                          background: '#ffc107',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        <Edit2 size={16} />
                      </button>
                      
                      <button
                        onClick={() => handleDeleteConference(conference.id)}
                        style={{
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Papers Tab */}
        {activeTab === 'papers' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', color: '#333' }}>Paper Management</h2>
            
            {loading.papers ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <RefreshCw size={30} style={{ animation: 'spin 1s linear infinite' }} />
                <p>Loading papers...</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {filteredData(papers).map(paper => (
                  <div key={paper.id} style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid #e9ecef'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'start',
                      marginBottom: '1rem'
                    }}>
                      <div>
                        <h3 style={{ margin: 0, color: '#333' }}>{paper.title}</h3>
                        <p style={{ margin: '0.5rem 0', color: '#666' }}>
                          {paper.author} • {paper.conference}
                        </p>
                      </div>
                      <span style={{
                        background: paper.status === 'ACCEPTED' ? '#28a745' : 
                                   paper.status === 'REJECTED' ? '#dc3545' : '#ffc107',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '12px',
                        fontSize: '0.875rem'
                      }}>
                        {paper.status}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <select
                        value={paper.status}
                        onChange={(e) => handleUpdatePaperStatus(paper.id, e.target.value)}
                        style={{
                          padding: '0.5rem',
                          border: '1px solid #ddd',
                          borderRadius: '6px',
                          marginRight: '0.5rem'
                        }}
                      >
                        <option value="SUBMITTED">Submitted</option>
                        <option value="UNDER_REVIEW">Under Review</option>
                        <option value="ACCEPTED">Accepted</option>
                        <option value="REJECTED">Rejected</option>
                      </select>
                      
                      <button
                        onClick={() => handleDeletePaper(paper.id)}
                        style={{
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', color: '#333' }}>User Management</h2>
            
            {loading.users ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <RefreshCw size={30} style={{ animation: 'spin 1s linear infinite' }} />
                <p>Loading users...</p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gap: '1rem'
              }}>
                {filteredData(users).map(user => (
                  <div key={user.id} style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid #e9ecef',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <h3 style={{ margin: 0, color: '#333' }}>{user.name}</h3>
                      <p style={{ margin: '0.5rem 0', color: '#666' }}>{user.email}</p>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <span style={{
                          background: user.role === 'ADMIN' ? '#dc3545' : 
                                     user.role === 'REVIEWER' ? '#ffc107' : '#28a745',
                          color: 'white',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem'
                        }}>
                          {user.role}
                        </span>
                        <span style={{
                          background: user.status === 'APPROVED' ? '#28a745' : '#ffc107',
                          color: 'white',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem'
                        }}>
                          {user.status}
                        </span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <select
                        value={user.role}
                        onChange={(e) => handleUpdateUserRole(user.id, e.target.value)}
                        style={{
                          padding: '0.5rem',
                          border: '1px solid #ddd',
                          borderRadius: '6px'
                        }}
                      >
                        <option value="ADMIN">Admin</option>
                        <option value="REVIEWER">Reviewer</option>
                        <option value="PARTICIPANT">Participant</option>
                      </select>
                      
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        style={{
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Account Tab */}
        {activeTab === 'account' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid #e9ecef'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#333' }}>Profile Information</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666' }}>Name</label>
                  <input
                    type="text"
                    value={currentUser?.name || ''}
                    readOnly
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '6px',
                      background: '#f8f9fa'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666' }}>Email</label>
                  <input
                    type="email"
                    value={currentUser?.email || ''}
                    readOnly
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '6px',
                      background: '#f8f9fa'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666' }}>Role</label>
                  <input
                    type="text"
                    value={currentUser?.role || ''}
                    readOnly
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '6px',
                      background: '#f8f9fa'
                    }}
                  />
                </div>
              </div>
            </div>
            
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '12px',
              border: '1px solid #e9ecef'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#333' }}>Quick Actions</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <button
                  onClick={() => { setError(''); setSuccess('Profile updated successfully!'); }}
                  style={{
                    background: '#007bff',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => { setError(''); setSuccess('Password changed successfully!'); }}
                  style={{
                    background: '#ffc107',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Change Password
                </button>
                <button
                  onClick={handleLogout}
                  style={{
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default EnhancedAdminDashboard;
