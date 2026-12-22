import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  FileText, 
  Star, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  Clock,
  LogOut,
  Search,
  Filter,
  ThumbsUp,
  ThumbsDown,
  Eye
} from 'lucide-react';

const ReviewerDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('assigned');
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const [assignedPapers] = useState([
    {
      id: 1,
      title: 'Deep Learning in Healthcare: A Comprehensive Survey',
      author: 'Dr. Sarah Johnson',
      conference: 'International Conference on AI',
      submittedDate: '2024-01-15',
      deadline: '2024-02-15',
      status: 'pending_review',
      abstract: 'This paper presents a comprehensive survey of deep learning applications in healthcare, covering medical imaging, drug discovery, and personalized medicine.',
      keywords: ['deep learning', 'healthcare', 'medical imaging', 'AI'],
      reviewStatus: null
    },
    {
      id: 2,
      title: 'Quantum Computing Applications in Cryptography',
      author: 'Prof. Michael Chen',
      conference: 'International Conference on AI',
      submittedDate: '2024-01-12',
      deadline: '2024-02-10',
      status: 'under_review',
      abstract: 'An exploration of quantum computing paradigms and their implications for modern cryptographic systems, including potential vulnerabilities and solutions.',
      keywords: ['quantum computing', 'cryptography', 'security', 'algorithms'],
      reviewStatus: 'in_progress'
    },
    {
      id: 3,
      title: 'Natural Language Processing for Mental Health Analysis',
      author: 'Dr. Emily Rodriguez',
      conference: 'Web Development Summit',
      submittedDate: '2024-01-08',
      deadline: '2024-02-05',
      status: 'completed',
      abstract: 'This study investigates the application of NLP techniques in analyzing mental health patterns from social media data and clinical notes.',
      keywords: ['NLP', 'mental health', 'machine learning', 'healthcare'],
      reviewStatus: 'completed'
    }
  ]);

  const [reviewForm, setReviewForm] = useState({
    paperId: null,
    overallScore: 5,
    originalityScore: 5,
    technicalScore: 5,
    clarityScore: 5,
    recommendation: 'accept',
    comments: '',
    strengths: '',
    weaknesses: '',
    confidentialComments: ''
  });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    console.log('Review submitted:', reviewForm);
    setShowReviewForm(false);
    setSelectedPaper(null);
    setReviewForm({
      paperId: null,
      overallScore: 5,
      originalityScore: 5,
      technicalScore: 5,
      clarityScore: 5,
      recommendation: 'accept',
      comments: '',
      strengths: '',
      weaknesses: '',
      confidentialComments: ''
    });
  };

  const openReviewForm = (paper) => {
    setSelectedPaper(paper);
    setReviewForm({...reviewForm, paperId: paper.id});
    setShowReviewForm(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending_review': return 'bg-yellow-100 text-yellow-800';
      case 'under_review': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderAssignedPapers = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Assigned Papers</h2>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search papers..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
              <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </button>
            </div>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {assignedPapers.map((paper) => (
            <div key={paper.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{paper.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{paper.abstract}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center">
                      <FileText className="w-4 h-4 mr-1" />
                      {paper.author}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      Deadline: {paper.deadline}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(paper.status)}`}>
                      {paper.status.replace('_', ' ')}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {paper.keywords.map((keyword, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="ml-4 flex flex-col items-end space-y-2">
                  {paper.reviewStatus === 'completed' ? (
                    <div className="text-green-600 flex items-center">
                      <CheckCircle className="w-5 h-5 mr-1" />
                      Reviewed
                    </div>
                  ) : (
                    <button
                      onClick={() => openReviewForm(paper)}
                      className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Review Paper
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderReviewForm = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Review Paper</h2>
          {selectedPaper && (
            <p className="text-gray-600 mt-1">{selectedPaper.title}</p>
          )}
        </div>
        
        <form onSubmit={handleSubmitReview} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Overall Quality
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setReviewForm({...reviewForm, overallScore: score})}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium transition-colors ${
                      reviewForm.overallScore >= score
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-600'
                        : 'border-gray-300 text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Originality
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setReviewForm({...reviewForm, originalityScore: score})}
                    className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center font-medium transition-colors ${
                      reviewForm.originalityScore >= score
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-600'
                        : 'border-gray-300 text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${score <= reviewForm.originalityScore ? 'fill-current' : ''}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Technical Quality
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setReviewForm({...reviewForm, technicalScore: score})}
                    className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center font-medium transition-colors ${
                      reviewForm.technicalScore >= score
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-600'
                        : 'border-gray-300 text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${score <= reviewForm.technicalScore ? 'fill-current' : ''}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Clarity & Presentation
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setReviewForm({...reviewForm, clarityScore: score})}
                    className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center font-medium transition-colors ${
                      reviewForm.clarityScore >= score
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-600'
                        : 'border-gray-300 text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${score <= reviewForm.clarityScore ? 'fill-current' : ''}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recommendation
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setReviewForm({...reviewForm, recommendation: 'accept'})}
                className={`flex items-center justify-center px-4 py-2 rounded-lg border-2 transition-all ${
                  reviewForm.recommendation === 'accept'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <ThumbsUp className="w-4 h-4 mr-2" />
                Accept
              </button>
              <button
                type="button"
                onClick={() => setReviewForm({...reviewForm, recommendation: 'minor_revision'})}
                className={`flex items-center justify-center px-4 py-2 rounded-lg border-2 transition-all ${
                  reviewForm.recommendation === 'minor_revision'
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Minor Revision
              </button>
              <button
                type="button"
                onClick={() => setReviewForm({...reviewForm, recommendation: 'reject'})}
                className={`flex items-center justify-center px-4 py-2 rounded-lg border-2 transition-all ${
                  reviewForm.recommendation === 'reject'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <ThumbsDown className="w-4 h-4 mr-2" />
                Reject
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Strengths
            </label>
            <textarea
              value={reviewForm.strengths}
              onChange={(e) => setReviewForm({...reviewForm, strengths: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              rows={3}
              placeholder="Highlight the key strengths of this paper..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Weaknesses
            </label>
            <textarea
              value={reviewForm.weaknesses}
              onChange={(e) => setReviewForm({...reviewForm, weaknesses: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              rows={3}
              placeholder="Identify areas for improvement..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comments to Author
            </label>
            <textarea
              value={reviewForm.comments}
              onChange={(e) => setReviewForm({...reviewForm, comments: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              rows={4}
              placeholder="Provide detailed feedback for the author..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confidential Comments (to committee only)
            </label>
            <textarea
              value={reviewForm.confidentialComments}
              onChange={(e) => setReviewForm({...reviewForm, confidentialComments: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              rows={3}
              placeholder="Any confidential remarks for the review committee..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={() => setShowReviewForm(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Reviewer Dashboard</h1>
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
          {['assigned', 'completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === tab
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Papers
            </button>
          ))}
        </div>

        {activeTab === 'assigned' && renderAssignedPapers()}
        {activeTab === 'completed' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Completed Reviews</h2>
            <p className="text-gray-600">You have completed 3 reviews this month.</p>
          </div>
        )}
      </div>

      {showReviewForm && renderReviewForm()}
    </div>
  );
};

export default ReviewerDashboard;
