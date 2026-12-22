import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Shield, Eye, EyeOff, Sparkles, LayoutDashboard } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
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
       const userRole = result.data.user.role.toLowerCase();
       if (userRole === 'admin') {
           navigate('/admin');
       } else {
           navigate('/student');
       }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen mesh-bg relative overflow-hidden flex flex-col font-sans">
      {/* Dynamic Background Orbs */}
      <div className="orb w-96 h-96 bg-purple-600/30 top-[-10%] left-[-10%]"></div>
      <div className="orb w-[30rem] h-[30rem] bg-indigo-600/20 bottom-[-15%] right-[-10%] animation-delay-2000"></div>
      <div className="orb w-64 h-64 bg-pink-500/20 top-[40%] left-[60%] animation-delay-4000"></div>

      {/* Modern Glass Navbar */}
      <header className="fixed w-full z-50 top-0 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto glass-panel border-none shadow-none py-4 px-6 flex justify-between items-center rounded-2xl bg-slate-900/40 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span onClick={() => navigate('/')} className="text-xl font-bold tracking-tight text-white font-['Outfit'] cursor-pointer">Student<span className="text-indigo-400">Platform</span></span>
          </div>
          <div>
            <Link to="/register" className="text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/10">
              Create Account
            </Link>
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4 z-10 pt-24">
        <div className="glass-panel p-8 sm:p-10 w-full max-w-md relative">
          
          <div className="absolute -top-12 -right-12 text-indigo-400/20 animate-pulse-slow">
            <Sparkles className="w-32 h-32" />
          </div>

          <div className="text-center mb-8 relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4 border border-white/20 shadow-inner">
              <Shield className="w-8 h-8 text-indigo-400" />
            </div>
            <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Welcome Back</h1>
            <p className="text-slate-400">Securely sign into your dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2 ml-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input w-full"
                placeholder="hello@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2 ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input w-full pr-12"
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-sm backdrop-blur-md animate-pulse">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="glass-button w-full py-3.5 mt-2 flex justify-center items-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                'Sign In Securely'
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500 relative z-10 border-t border-white/10 pt-6">
            <p className="mb-1">Demo Access Credentials:</p>
            <p className="font-mono bg-black/20 inline-block px-2 py-1 rounded">admin@example.com / password</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
