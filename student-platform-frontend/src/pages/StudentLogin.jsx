import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { GraduationCap, Eye, EyeOff, Sparkles, LayoutDashboard, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const StudentLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }


    setLoading(true);

    const result = await login(email, password);
    if (!result.success) {
      setError(result.message);
    } else {
       if (result.data.user.role.toLowerCase() === 'participant') {
           navigate('/student');
       } else {
           setError('Access Denied: You are not authorized as a student');
       }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen mesh-bg relative overflow-hidden flex flex-col font-sans">
      <div className="orb w-96 h-96 bg-purple-600/30 top-[-10%] left-[-10%]"></div>
      <div className="orb w-[30rem] h-[30rem] bg-indigo-600/20 bottom-[-15%] right-[-10%] animation-delay-2000"></div>

      <header className="fixed w-full z-50 top-0 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto glass-panel border-none shadow-none py-4 px-6 flex justify-between items-center rounded-2xl bg-slate-900/40 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span onClick={() => navigate('/')} className="text-xl font-bold tracking-tight text-white font-['Outfit'] cursor-pointer">Student<span className="text-indigo-400">Platform</span></span>
          </div>
          <button onClick={() => navigate('/')} className="text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/10 flex items-center">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </button>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4 z-10 pt-24">
        <div className="glass-panel p-8 sm:p-10 w-full max-w-md relative">
          <div className="absolute -top-12 -right-12 text-purple-400/20 animate-pulse-slow">
            <Sparkles className="w-32 h-32" />
          </div>

          <div className="text-center mb-8 relative z-10">
            <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Student Portal</h1>
            <p className="text-slate-400">Sign in to manage your submissions</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Student Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input w-full"
                placeholder="hello@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input w-full pr-12"
                  placeholder="••••••••"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>


            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-sm backdrop-blur-md">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="glass-button w-full py-3.5 mt-2 flex justify-center items-center bg-purple-600 hover:bg-purple-700">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Open My Dashboard'}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500 border-t border-white/10 pt-6">
            <p className="mb-2">Don't have an account yet?</p>
            <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">Create Student Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
