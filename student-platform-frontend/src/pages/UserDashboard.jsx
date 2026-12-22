import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calendar, 
  FileText, 
  Upload, 
  LogOut, 
  Plus,
  Search,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Brain,
  Star,
  TrendingUp
} from 'lucide-react';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('conferences');
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [showAIFeedback, setShowAIFeedback] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [registeredSessions, setRegisteredSessions] = useState([]);

  const [conferences] = useState([
    {
      id: 1,
      title: 'International Conference on AI',
      date: '2024-03-15',
      location: 'Virtual',
      status: 'registration_open',
      description: 'Join us for the premier AI conference featuring latest research and innovations.',
      deadline: '2024-02-28',
      sessions: [
        { id: 1, title: 'Keynote: Future of AI', time: '09:00 AM', speaker: 'Dr. Smith', capacity: 100, registered: 45 },
        { id: 2, title: 'Machine Learning Workshop', time: '11:00 AM', speaker: 'Prof. Johnson', capacity: 50, registered: 38 },
        { id: 3, title: 'Ethics in AI Panel', time: '02:00 PM', speaker: 'Multiple Speakers', capacity: 75, registered: 62 }
      ]
    },
    {
      id: 2,
      title: 'Web Development Summit',
      date: '2024-02-20',
      location: 'New York',
      status: 'registration_closed',
      description: 'A comprehensive summit on modern web development technologies and practices.',
      deadline: '2024-01-31',
      sessions: [
        { id: 4, title: 'React Best Practices', time: '10:00 AM', speaker: 'Jane Doe', capacity: 40, registered: 40 },
        { id: 5, title: 'CSS Grid Masterclass', time: '01:00 PM', speaker: 'John Smith', capacity: 30, registered: 28 }
      ]
    }
  ]);

  const [mySubmissions, setMySubmissions] = useState([
    {
      id: 1,
      title: 'Machine Learning in Healthcare',
      conference: 'International Conference on AI',
      submittedDate: '2024-01-15',
      status: 'under_review',
      reviews: 2,
      aiFeedback: {
        score: 8.5,
        strengths: ['Strong methodology', 'Comprehensive literature review', 'Clear objectives'],
        improvements: ['Add more recent citations', 'Expand methodology section'],
        recommendation: 'Good potential with minor revisions'
      }
    },
    {
      id: 2,
      title: 'Modern React Patterns',
      conference: 'Web Development Summit',
      submittedDate: '2024-01-10',
      status: 'accepted',
      reviews: 3,
      aiFeedback: {
        score: 9.2,
        strengths: ['Innovative approach', 'Practical examples', 'Well-structured'],
        improvements: ['Add performance benchmarks'],
        recommendation: 'Excellent work, ready for publication'
      }
    }
  ]);

  const [submissionForm, setSubmissionForm] = useState({
    title: '',
    abstract: '',
    conference: '',
    authors: '',
    keywords: ''
  });

  const registerForSession = (sessionId) => {
    if (!registeredSessions.includes(sessionId)) {
      setRegisteredSessions([...registeredSessions, sessionId]);
    }
  };

  const unregisterFromSession = (sessionId) => {
    setRegisteredSessions(registeredSessions.filter(id => id !== sessionId));
  };

  const viewAIFeedback = (submission) => {
    setSelectedSubmission(submission);
    setShowAIFeedback(true);
  };

  const handleSubmitPaper = (e) => {
    e.preventDefault();
    const newSubmission = {
      id: mySubmissions.length + 1,
      title: submissionForm.title,
      conference: conferences.find(c => c.id === parseInt(submissionForm.conference))?.title || '',
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'submitted',
      reviews: 0,
      aiFeedback: {
        score: Math.random() * 3 + 7,
        strengths: ['Good structure', 'Clear objectives'],
        improvements: ['Add more examples'],
        recommendation: 'Promising work'
      }
    };
    setMySubmissions([...mySubmissions, newSubmission]);
    setSubmissionForm({ title: '', abstract: '', conference: '', authors: '', keywords: '' });
    setShowSubmissionForm(false);
    setActiveTab('submissions');
  };

  const renderSessions = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Available Sessions</h2>
          <p className="text-gray-600 mt-1">Register for conference sessions and workshops</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {conferences.flatMap(conference => 
            conference.sessions.map(session => {
              const isRegistered = registeredSessions.includes(session.id);
              const isFull = session.registered >= session.capacity;
              
              return (
                <div key={session.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 mb-2">{session.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">Speaker: {session.speaker}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {session.time}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {conferences.find(c => c.sessions.some(s => s.id === session.id))?.title}
                        </span>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${
                                isFull ? 'bg-red-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${(session.registered / session.capacity) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">
                            {session.registered}/{session.capacity} registered
                          </span>
                        </div>
                        
                        {isFull && (
                          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                            Full
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="ml-4">
                      {isRegistered ? (
                        <button
                          onClick={() => unregisterFromSession(session.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Unregister
                        </button>
                      ) : (
                        <button
                          onClick={() => registerForSession(session.id)}
                          disabled={isFull}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            isFull
                              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          {isFull ? 'Full' : 'Register'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      
      {registeredSessions.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">My Registered Sessions</h2>
            <p className="text-gray-600 mt-1">You have registered for {registeredSessions.length} session(s)</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {registeredSessions.map(sessionId => {
                const session = conferences.flatMap(c => c.sessions).find(s => s.id === sessionId);
                const conference = conferences.find(c => c.sessions.some(s => s.id === sessionId));
                return session ? (
                  <div key={sessionId} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-1">{session.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{session.speaker}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{session.time}</span>
                      <span>{conference?.title}</span>
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderConferences = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {conferences.map((conference) => (
        <div key={conference.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{conference.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{conference.description}</p>
              </div>
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                conference.status === 'registration_open' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {conference.status.replace('_', ' ')}
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-2" />
                {conference.date}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-2" />
                Deadline: {conference.deadline}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <FileText className="w-4 h-4 mr-2" />
                {conference.location}
              </div>
            </div>

            <div className="flex space-x-3">
              <button 
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  conference.status === 'registration_open'
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                disabled={conference.status !== 'registration_open'}
              >
                Register Now
              </button>
              <button 
                className={`flex-1 px-4 py-2 rounded-lg font-medium border transition-colors ${
                  conference.status === 'registration_open'
                    ? 'border-indigo-600 text-indigo-600 hover:bg-indigo-50'
                    : 'border-gray-300 text-gray-400 cursor-not-allowed'
                }`}
                disabled={conference.status !== 'registration_open'}
                onClick={() => {
                  if (conference.status === 'registration_open') {
                    setSubmissionForm({...submissionForm, conference: conference.id});
                    setShowSubmissionForm(true);
                  }
                }}
              >
                Submit Paper
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSubmissions = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">My Submissions</h2>
          <button 
            onClick={() => setShowSubmissionForm(true)}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Submission
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Paper Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Conference
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Submitted Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mySubmissions.map((submission) => (
              <tr key={submission.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{submission.title}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {submission.conference}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {submission.submittedDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full flex items-center w-fit ${
                    submission.status === 'accepted' ? 'bg-green-100 text-green-800' :
                    submission.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    submission.status === 'under_review' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {submission.status === 'accepted' && <CheckCircle className="w-3 h-3 mr-1" />}
                    {submission.status === 'rejected' && <XCircle className="w-3 h-3 mr-1" />}
                    {submission.status === 'under_review' && <Clock className="w-3 h-3 mr-1" />}
                    {submission.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    onClick={() => viewAIFeedback(submission)}
                    className="text-purple-600 hover:text-purple-900 mr-3"
                    title="View AI Feedback"
                  >
                    <Brain className="w-4 h-4" />
                  </button>
                  <button className="text-indigo-600 hover:text-indigo-900">
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSubmissionForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Submit New Paper</h2>
        </div>
        <form onSubmit={handleSubmitPaper} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Paper Title *
            </label>
            <input
              type="text"
              required
              value={submissionForm.title}
              onChange={(e) => setSubmissionForm({...submissionForm, title: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              placeholder="Enter paper title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Conference *
            </label>
            <select
              required
              value={submissionForm.conference}
              onChange={(e) => setSubmissionForm({...submissionForm, conference: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            >
              <option value="">Select a conference</option>
              {conferences.filter(c => c.status === 'registration_open').map(conference => (
                <option key={conference.id} value={conference.id}>
                  {conference.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Abstract *
            </label>
            <textarea
              required
              value={submissionForm.abstract}
              onChange={(e) => setSubmissionForm({...submissionForm, abstract: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              rows={4}
              placeholder="Enter paper abstract"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Authors *
            </label>
            <input
              type="text"
              required
              value={submissionForm.authors}
              onChange={(e) => setSubmissionForm({...submissionForm, authors: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              placeholder="Enter author names (comma separated)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Keywords
            </label>
            <input
              type="text"
              value={submissionForm.keywords}
              onChange={(e) => setSubmissionForm({...submissionForm, keywords: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              placeholder="Enter keywords (comma separated)"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowSubmissionForm(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Submit Paper
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderAIFeedback = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Brain className="w-5 h-5 mr-2 text-purple-600" />
              AI Feedback Analysis
            </h2>
            <button
              onClick={() => setShowAIFeedback(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>
          {selectedSubmission && (
            <p className="text-gray-600 mt-1">{selectedSubmission.title}</p>
          )}
        </div>
        
        {selectedSubmission?.aiFeedback && (
          <div className="p-6 space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-900">Overall AI Score</h3>
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-2xl font-bold text-purple-600">
                    {selectedSubmission.aiFeedback.score.toFixed(1)}/10
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                  style={{ width: `${selectedSubmission.aiFeedback.score * 10}%` }}
                ></div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                <Star className="w-4 h-4 text-green-600 mr-2" />
                Strengths
              </h3>
              <ul className="space-y-2">
                {selectedSubmission.aiFeedback.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                <TrendingUp className="w-4 h-4 text-orange-600 mr-2" />
                Areas for Improvement
              </h3>
              <ul className="space-y-2">
                {selectedSubmission.aiFeedback.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-4 h-4 border-2 border-orange-500 rounded-full mr-2 mt-0.5 flex-shrink-0"></div>
                    <span className="text-gray-700">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">AI Recommendation</h3>
              <p className="text-gray-700 italic">
                "{selectedSubmission.aiFeedback.recommendation}"
              </p>
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowAIFeedback(false)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Participant Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
              <button
                onClick={logout}
                className="flex items-center px-4 py-2 text-gray-700 hover:text-gray-900"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
          {['conferences', 'sessions', 'submissions'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === tab
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'conferences' && renderConferences()}
        {activeTab === 'sessions' && renderSessions()}
        {activeTab === 'submissions' && renderSubmissions()}
      </div>

      {showSubmissionForm && renderSubmissionForm()}
      {showAIFeedback && renderAIFeedback()}
    </div>
  );
};

export default UserDashboard;
