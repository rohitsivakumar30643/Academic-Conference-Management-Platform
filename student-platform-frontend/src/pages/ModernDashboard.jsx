import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Users, FileText, Calendar, 
  Clock, CheckCircle, AlertTriangle, 
  Activity, BarChart3, Eye, ArrowUpRight,
  Filter, Download, RefreshCw
} from 'lucide-react';
import Layout from '../components/Layout';
import { conferenceService, paperService, userService } from '../services/api';

const ModernDashboard = () => {
  const [stats, setStats] = useState({
    conferences: 0,
    papers: 0,
    users: 0,
    pendingReviews: 0,
    thisMonth: 0,
    growth: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [conferences, papers, users] = await Promise.all([
          conferenceService.getAll(),
          paperService.getAll(),
          userService.getAll()
        ]);

        setStats({
          conferences: conferences.length,
          papers: papers.length,
          users: users.length,
          pendingReviews: papers.filter(p => p.status === 'UNDER_REVIEW').length,
          thisMonth: Math.floor(Math.random() * 50) + 10,
          growth: Math.floor(Math.random() * 30) + 5
        });

        // Simulate recent activity
        setRecentActivity([
          {
            id: 1,
            type: 'paper',
            title: 'New paper submitted',
            description: 'Machine Learning in Healthcare',
            time: '2 minutes ago',
            user: 'Pavan Bhargav'
          },
          {
            id: 2,
            type: 'conference',
            title: 'Conference created',
            description: 'ICML 2024',
            time: '1 hour ago',
            user: 'Admin'
          },
          {
            id: 3,
            type: 'user',
            title: 'New user registered',
            description: 'Sarah Johnson joined',
            time: '3 hours ago',
            user: 'System'
          }
        ]);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const statCards = [
    {
      title: 'Total Conferences',
      value: stats.conferences,
      icon: <Calendar className="w-8 h-8" />,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
      changeType: 'increase'
    },
    {
      title: 'Total Papers',
      value: stats.papers,
      icon: <FileText className="w-8 h-8" />,
      color: 'from-green-500 to-green-600',
      change: '+8%',
      changeType: 'increase'
    },
    {
      title: 'Active Users',
      value: stats.users,
      icon: <Users className="w-8 h-8" />,
      color: 'from-purple-500 to-purple-600',
      change: '+15%',
      changeType: 'increase'
    },
    {
      title: 'Pending Reviews',
      value: stats.pendingReviews,
      icon: <Clock className="w-8 h-8" />,
      color: 'from-orange-500 to-orange-600',
      change: '-5%',
      changeType: 'decrease'
    }
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case 'paper': return <FileText className="w-5 h-5" />;
      case 'conference': return <Calendar className="w-5 h-5" />;
      case 'user': return <Users className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'paper': return 'bg-blue-100 text-blue-800';
      case 'conference': return 'bg-green-100 text-green-800';
      case 'user': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <Layout title="Dashboard">
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="w-8 h-8 animate-spin text-blue-500" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Dashboard">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-gradient-to-r p-3 rounded-full">
                    <div className={`w-6 h-6 text-white ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">{stat.title}</dt>
                      <dd className="text-lg font-medium text-gray-900">{stat.value}</dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div className={`bg-gray-50 px-4 py-3 flex items-center justify-between ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}>
                <span className="text-sm font-medium">{stat.change}</span>
                <div className="flex items-center">
                  {stat.changeType === 'increase' ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 transform rotate-180" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-white p-6 shadow rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Overview</h3>
              <div className="flex items-center space-x-2">
                <button className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100">
                  <Filter className="w-5 h-5 text-blue-600" />
                </button>
                <button className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100">
                  <Download className="w-5 h-5 text-blue-600" />
                </button>
              </div>
            </div>
            
            {/* Mock Chart */}
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-gray-400 mb-4" />
                <p className="text-gray-600">Analytics Chart</p>
                <p className="text-sm text-gray-500">Interactive charts coming soon</p>
              </div>
            </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 shadow rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View all
              </button>
            </div>
            
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 p-2 rounded-full ${getActivityColor(activity.type)}`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{activity.description}</p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{activity.user}</span>
                      <span>•</span>
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="flex items-center justify-center px-4 py-3 bg-blue-600 rounded-md text-white font-medium hover:bg-blue-700 transition-colors">
                <Calendar className="w-5 h-5 mr-2" />
                Create Conference
              </button>
              <button className="flex items-center justify-center px-4 py-3 bg-green-600 rounded-md text-white font-medium hover:bg-green-700 transition-colors">
                <FileText className="w-5 h-5 mr-2" />
                Submit Paper
              </button>
              <button className="flex items-center justify-center px-4 py-3 bg-purple-600 rounded-md text-white font-medium hover:bg-purple-700 transition-colors">
                <Users className="w-5 h-5 mr-2" />
                Invite User
              </button>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 shadow rounded-lg">
            <h3 className="text-lg font-medium text-gray-900 mb-4">System Health</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">API Status</span>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  <span className="text-sm font-medium text-green-600">Operational</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Database</span>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  <span className="text-sm font-medium text-green-600">Connected</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Last Backup</span>
                <span className="text-sm font-medium text-gray-900">2 hours ago</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 shadow rounded-lg">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Performance</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Response Time</span>
                <span className="text-sm font-medium text-gray-900">142ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Uptime</span>
                <span className="text-sm font-medium text-green-600">99.9%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Server Load</span>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  <span className="text-sm font-medium text-green-600">Normal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ModernDashboard;
