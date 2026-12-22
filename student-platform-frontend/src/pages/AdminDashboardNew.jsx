import React, { useState } from 'react';
import { 
  Layout, 
  Menu, 
  Card, 
  Button, 
  Table, 
  Input, 
  Select, 
  Modal, 
  Form, 
  Tag, 
  Dropdown,
  Calendar,
  BarChart,
  Users,
  FileText,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  UserCheck,
  UserX,
  Megaphone,
  TrendingUp,
  CalendarDays,
  UserCircle,
  FolderOpen,
  ClipboardList,
  Award
} from 'lucide-react';

const Space = ({ children }) => <div style={{ display: 'flex', gap: '0.5rem' }}>{children}</div>;

const AdminDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Sample data
  const conferences = [
    { id: 1, title: 'AI Conference 2024', venue: 'Boston Convention Center', dates: 'Mar 15-17, 2024', status: 'Active' },
    { id: 2, title: 'Web Dev Summit', venue: 'San Francisco Tech Hub', dates: 'Apr 20-22, 2024', status: 'Upcoming' },
    { id: 3, title: 'Healthcare Innovation', venue: 'New York Medical Center', dates: 'May 10-12, 2024', status: 'Planning' }
  ];

  const papers = [
    { id: 1, title: 'Deep Learning in Healthcare', author: 'Dr. Sarah Johnson', conference: 'AI Conference 2024', status: 'Under Review' },
    { id: 2, title: 'React Performance Optimization', author: 'Michael Chen', conference: 'Web Dev Summit', status: 'Approved' },
    { id: 3, title: 'Quantum Computing Applications', author: 'Emily Williams', conference: 'AI Conference 2024', status: 'Pending' }
  ];

  const reviewers = [
    { id: 1, name: 'Dr. Robert Smith', expertise: 'Machine Learning', papers: 5 },
    { id: 2, name: 'Prof. Lisa Anderson', expertise: 'Web Technologies', papers: 3 },
    { id: 3, name: 'Dr. James Wilson', expertise: 'Healthcare AI', papers: 7 }
  ];

  const registrations = [
    { id: 1, name: 'John Doe', email: 'john@example.com', conference: 'AI Conference 2024', status: 'Approved' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', conference: 'Web Dev Summit', status: 'Pending' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', conference: 'Healthcare Innovation', status: 'Approved' }
  ];

  const announcements = [
    { id: 1, title: 'Early Bird Registration Open', date: '2024-01-15', content: 'Register now for early bird discounts' },
    { id: 2, title: 'Call for Papers Extended', date: '2024-01-20', content: 'Submission deadline extended to Feb 15' }
  ];

  const users = [
    { id: 1, name: 'Admin User', email: 'admin@confhub.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Reviewer User', email: 'reviewer@confhub.com', role: 'Reviewer', status: 'Active' },
    { id: 3, name: 'Participant User', email: 'participant@confhub.com', role: 'Participant', status: 'Blocked' }
  ];

  const menuItems = [
    { key: 'dashboard', icon: <Layout size={20} />, label: 'Dashboard' },
    { key: 'conferences', icon: <CalendarDays size={20} />, label: 'Manage Conferences' },
    { key: 'papers', icon: <FileText size={20} />, label: 'Manage Paper Submissions' },
    { key: 'reviewers', icon: <ClipboardList size={20} />, label: 'Assign Reviewers' },
    { key: 'review-management', icon: <Users size={20} />, label: 'Review Management' },
    { key: 'sessions', icon: <Calendar size={20} />, label: 'Schedule Sessions' },
    { key: 'registrations', icon: <UserCheck size={20} />, label: 'Manage Registrations' },
    { key: 'announcements', icon: <Megaphone size={20} />, label: 'Announcements' },
    { key: 'reports', icon: <TrendingUp size={20} />, label: 'Reports' },
    { key: 'users', icon: <UserCircle size={20} />, label: 'User Management' },
    { key: 'logout', icon: <LogOut size={20} />, label: 'Logout' }
  ];

  const renderDashboard = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      <Card style={{ padding: '1.5rem', textAlign: 'center', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#007bff', marginBottom: '0.5rem' }}>24</div>
        <div style={{ color: '#666', fontSize: '1.1rem' }}>Total Conferences</div>
      </Card>
      <Card style={{ padding: '1.5rem', textAlign: 'center', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#28a745', marginBottom: '0.5rem' }}>156</div>
        <div style={{ color: '#666', fontSize: '1.1rem' }}>Total Papers</div>
      </Card>
      <Card style={{ padding: '1.5rem', textAlign: 'center', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#ffc107', marginBottom: '0.5rem' }}>48</div>
        <div style={{ color: '#666', fontSize: '1.1rem' }}>Under Review</div>
      </Card>
      <Card style={{ padding: '1.5rem', textAlign: 'center', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#17a2b8', marginBottom: '0.5rem' }}>1,234</div>
        <div style={{ color: '#666', fontSize: '1.1rem' }}>Registered Users</div>
      </Card>
    </div>
  );

  const renderConferences = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0, color: '#333' }}>Manage Conferences</h2>
        <Button 
          onClick={() => setModalVisible(true)}
          style={{ 
            background: '#007bff', 
            color: 'white', 
            border: 'none', 
            padding: '0.5rem 1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          <Plus size={16} /> Add Conference
        </Button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f8f9fa' }}>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Title</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Venue</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Dates</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {conferences.map((conference) => (
            <tr key={conference.id}>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{conference.title}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{conference.venue}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{conference.dates}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <Space>
                  <Button 
                    onClick={() => { setEditingItem(conference); setModalVisible(true); }}
                    style={{ background: '#ffc107', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    <Edit size={16} />
                  </Button>
                  <Button style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                    <Trash2 size={16} />
                  </Button>
                </Space>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );

  const renderPapers = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0, color: '#333' }}>Manage Paper Submissions</h2>
        <Button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
          <Plus size={16} /> Add Paper
        </Button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f8f9fa' }}>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Paper Title</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Author</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Conference</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Status</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {papers.map((paper) => (
            <tr key={paper.id}>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{paper.title}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{paper.author}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{paper.conference}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.875rem',
                  background: paper.status === 'Approved' ? '#d4edda' : paper.status === 'Under Review' ? '#fff3cd' : '#d1ecf1',
                  color: paper.status === 'Approved' ? '#155724' : paper.status === 'Under Review' ? '#856404' : '#0c5460'
                }}>
                  {paper.status}
                </span>
              </td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <Space>
                  <Button style={{ background: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                    <Eye size={16} />
                  </Button>
                  <Button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                    <CheckCircle size={16} />
                  </Button>
                  <Button style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                    <XCircle size={16} />
                  </Button>
                </Space>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );

  const renderAssignReviewers = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ margin: '0 0 1.5rem', color: '#333' }}>Assign Reviewers</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Select Paper</label>
          <select style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}>
            {papers.map((paper) => (
              <option key={paper.id}>{paper.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Select Reviewer</label>
          <select style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}>
            {reviewers.map((reviewer) => (
              <option key={reviewer.id}>{reviewer.name} - {reviewer.expertise}</option>
            ))}
          </select>
        </div>
      </div>
      <Button style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
        Assign Reviewer
      </Button>
    </Card>
  );

  const renderSessions = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ margin: '0 0 1.5rem', color: '#333' }}>Schedule Sessions</h2>
      <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Session Title</label>
          <input type="text" placeholder="Enter session title" style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Speaker</label>
          <input type="text" placeholder="Enter speaker name" style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Time</label>
          <input type="datetime-local" style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Room</label>
          <input type="text" placeholder="Enter room number" style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <Button type="submit" style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
            Schedule Session
          </Button>
        </div>
      </form>
    </Card>
  );

  const renderRegistrations = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ margin: '0 0 1.5rem', color: '#333' }}>Manage Registrations</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f8f9fa' }}>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Name</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Email</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Conference</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Status</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((registration) => (
            <tr key={registration.id}>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{registration.name}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{registration.email}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{registration.conference}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.875rem',
                  background: registration.status === 'Approved' ? '#d4edda' : '#fff3cd',
                  color: registration.status === 'Approved' ? '#155724' : '#856404'
                }}>
                  {registration.status}
                </span>
              </td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <Space>
                  <Button style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                    <CheckCircle size={16} />
                  </Button>
                  <Button style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                    <XCircle size={16} />
                  </Button>
                </Space>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );

  const renderAnnouncements = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ margin: '0 0 1.5rem', color: '#333' }}>Announcements</h2>
      <form style={{ marginBottom: '2rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Title</label>
          <input type="text" placeholder="Enter announcement title" style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Content</label>
          <textarea placeholder="Enter announcement content" rows={4} style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
        </div>
        <Button type="submit" style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
          Create Announcement
        </Button>
      </form>
      
      <h3 style={{ margin: '0 0 1rem', color: '#333' }}>Recent Announcements</h3>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {announcements.map((announcement) => (
          <div key={announcement.id} style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '4px' }}>
            <h4 style={{ margin: '0 0 0.5rem', color: '#333' }}>{announcement.title}</h4>
            <p style={{ margin: '0 0 0.5rem', color: '#666' }}>{announcement.content}</p>
            <small style={{ color: '#999' }}>{announcement.date}</small>
          </div>
        ))}
      </div>
    </Card>
  );

  const renderReports = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ margin: '0 0 1.5rem', color: '#333' }}>Reports</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <BarChart size={48} style={{ color: '#007bff', marginBottom: '1rem' }} />
          <h3 style={{ margin: '0 0 0.5rem', color: '#333' }}>Submission Trends</h3>
          <p style={{ margin: 0, color: '#666' }}>Chart placeholder for submission analytics</p>
        </div>
        <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <TrendingUp size={48} style={{ color: '#28a745', marginBottom: '1rem' }} />
          <h3 style={{ margin: '0 0 0.5rem', color: '#333' }}>Conference Growth</h3>
          <p style={{ margin: 0, color: '#666' }}>Chart placeholder for growth metrics</p>
        </div>
        <div style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <Users size={48} style={{ color: '#ffc107', marginBottom: '1rem' }} />
          <h3 style={{ margin: '0 0 0.5rem', color: '#333' }}>User Statistics</h3>
          <p style={{ margin: 0, color: '#666' }}>Chart placeholder for user analytics</p>
        </div>
      </div>
    </Card>
  );

  const renderUsers = () => (
    <Card style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ margin: '0 0 1.5rem', color: '#333' }}>User Management</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f8f9fa' }}>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Name</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Email</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Role</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Status</th>
            <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{user.name}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{user.email}</td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <select style={{ padding: '0.25rem', border: '1px solid #ddd', borderRadius: '4px' }}>
                  <option>Admin</option>
                  <option>Reviewer</option>
                  <option>Participant</option>
                </select>
              </td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.875rem',
                  background: user.status === 'Active' ? '#d4edda' : '#f8d7da',
                  color: user.status === 'Active' ? '#155724' : '#721c24'
                }}>
                  {user.status}
                </span>
              </td>
              <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                <Button 
                  style={{ 
                    background: user.status === 'Active' ? '#dc3545' : '#28a745', 
                    color: 'white', 
                    border: 'none', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px', 
                    cursor: 'pointer' 
                  }}
                >
                  {user.status === 'Active' ? <UserX size={16} /> : <UserCheck size={16} />}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard': return renderDashboard();
      case 'conferences': return renderConferences();
      case 'papers': return renderPapers();
      case 'reviewers': return renderAssignReviewers();
      case 'review-management': return renderPapers();
      case 'sessions': return renderSessions();
      case 'registrations': return renderRegistrations();
      case 'announcements': return renderAnnouncements();
      case 'reports': return renderReports();
      case 'users': return renderUsers();
      default: return renderDashboard();
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Sidebar */}
      <div style={{ 
        width: '250px', 
        background: '#2c3e50', 
        color: 'white',
        padding: '1rem 0'
      }}>
        <div style={{ padding: '1rem', borderBottom: '1px solid #34495e', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Settings size={24} />
            Admin Panel
          </h2>
        </div>
        <nav>
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                if (item.key === 'logout') {
                  window.location.href = '/';
                } else {
                  setActiveMenu(item.key);
                }
              }}
              style={{
                width: '100%',
                padding: '1rem',
                background: activeMenu === item.key ? '#34495e' : 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => {
                if (activeMenu !== item.key) {
                  e.target.style.background = '#34495e';
                }
              }}
              onMouseOut={(e) => {
                if (activeMenu !== item.key) {
                  e.target.style.background = 'transparent';
                }
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h1 style={{ margin: 0, color: '#333', fontSize: '2rem' }}>
            {menuItems.find(item => item.key === activeMenu)?.label || 'Dashboard'}
          </h1>
        </div>
        {renderContent()}
      </div>

      {/* Modal */}
      {modalVisible && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '8px',
            width: '90%',
            maxWidth: '500px'
          }}>
            <h2 style={{ margin: '0 0 1rem', color: '#333' }}>
              {editingItem ? 'Edit Conference' : 'Add Conference'}
            </h2>
            <form>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Title</label>
                <input type="text" defaultValue={editingItem?.title || ''} style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Venue</label>
                <input type="text" defaultValue={editingItem?.venue || ''} style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Dates</label>
                <input type="text" defaultValue={editingItem?.dates || ''} style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <Button 
                  onClick={() => { setModalVisible(false); setEditingItem(null); }}
                  style={{ background: '#6c757d', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  style={{ background: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  {editingItem ? 'Update' : 'Create'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
