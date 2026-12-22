import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Eye, EyeOff, CheckCircle, AlertCircle, Shield, GraduationCap, Users, Sparkles, LayoutDashboard
} from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'participant',
  });
  
  const [validationErrors, setValidationErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const roles = [
    { value: 'participant', label: 'Student/Participant', icon: <Users className="w-5 h-5" /> },
    { value: 'admin', label: 'Administrator', icon: <Shield className="w-5 h-5" /> }
  ];

  const handleInputChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    
    // Real-time validation (Level 6 Enhancement)
    setValidationErrors(prev => {
        const newErrors = { ...prev };
        if (fieldName === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                newErrors.email = 'Please enter a valid email address';
            } else {
                delete newErrors.email;
            }
        }
        if (fieldName === 'password' || fieldName === 'confirmPassword') {
            const pwd = fieldName === 'password' ? value : formData.password;
            const confirm = fieldName === 'confirmPassword' ? value : formData.confirmPassword;
            if (pwd && confirm && pwd !== confirm) {
                newErrors.confirmPassword = 'Passwords do not match';
            } else {
                delete newErrors.confirmPassword;
            }
            if (fieldName === 'password' && value.length < 6) {
                newErrors.password = 'Password must be at least 6 characters';
            } else if (fieldName === 'password') {
                delete newErrors.password;
            }
        }
        if (fieldName === 'name') {
            if (value.length > 0) delete newErrors.name;
        }
        return newErrors;
    });
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    if (!formData.name) errors.name = 'Name is required';
    if (!formData.email) errors.email = 'Email is required';
    if (!formData.password) errors.password = 'Password is required';
    if (formData.password.length < 6) errors.password = 'Password must be at least 6 characters';
    
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }


    if (Object.keys(errors).length > 0) isValid = false;

    setValidationErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setSuccess('Account created! Redirecting...');
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen mesh-bg relative overflow-hidden flex flex-col font-sans">
      <div className="orb w-96 h-96 bg-indigo-600/30 top-[-10%] right-[-10%]"></div>
      <div className="orb w-[30rem] h-[30rem] bg-purple-600/20 bottom-[-15%] left-[-10%] animation-delay-2000"></div>

      <header className="fixed w-full z-50 top-0 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto glass-panel border-none shadow-none py-4 px-6 flex justify-between items-center rounded-2xl bg-slate-900/40 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span onClick={() => navigate('/')} className="text-xl font-bold tracking-tight text-white font-['Outfit'] cursor-pointer">Student<span className="text-indigo-400">Platform</span></span>
          </div>
          <Link to="/login" className="text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/10">
            Sign In Instead
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 z-10 pt-28 pb-12">
        <div className="glass-panel p-8 sm:p-10 w-full max-w-lg relative">
          <div className="absolute -top-10 -left-10 text-purple-400/20 animate-pulse-slow">
            <Sparkles className="w-24 h-24" />
          </div>

          <div className="text-center mb-8 relative z-10">
            <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Create Account</h2>
            <p className="text-slate-400">Join StudentPlatform to begin</p>
          </div>

          {success && (
            <div className="bg-green-500/10 border border-green-500/50 rounded-xl p-4 mb-6 flex items-center backdrop-blur-md">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 shrink-0" />
              <span className="text-green-300 font-medium">{success}</span>
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 mb-6 flex items-center backdrop-blur-md">
              <AlertCircle className="w-5 h-5 text-red-400 mr-3 shrink-0" />
              <span className="text-red-300 font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="glass-input w-full"
                placeholder="Pavan Bhargav"
              />
              {validationErrors.name && <p className="mt-1.5 text-xs text-red-400 font-medium ml-1">{validationErrors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="glass-input w-full"
                placeholder="hello@example.com"
              />
              {validationErrors.email && <p className="mt-1.5 text-xs text-red-400 font-medium ml-1">{validationErrors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Role</label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange('role', e.target.value)}
                className="glass-input w-full appearance-none bg-slate-800"
              >
                {roles.map(role => (
                  <option key={role.value} value={role.value} className="bg-slate-800 text-white">{role.label}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="glass-input w-full pr-10"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white transition-colors">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {validationErrors.password && <p className="mt-1.5 text-xs text-red-400 font-medium ml-1">{validationErrors.password}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="glass-input w-full pr-10"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white transition-colors">
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {validationErrors.confirmPassword && <p className="mt-1.5 text-xs text-red-400 font-medium ml-1">{validationErrors.confirmPassword}</p>}
              </div>
            </div>


            <button
              type="submit"
              disabled={loading}
              className="glass-button w-full py-4 mt-4 flex justify-center items-center text-lg"
            >
              {loading ? (
                 <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                 'Create StudentPlatform Account'
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Register;
