import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Sparkles, LayoutDashboard, UserPlus, LogIn, ChevronRight, ArrowRight, Zap, Target, BookOpen, GraduationCap } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen mesh-bg relative overflow-hidden flex flex-col font-sans">
      {/* Dynamic Background Orbs */}
      <div className="orb w-96 h-96 bg-purple-600/30 top-[-10%] left-[-10%]"></div>
      <div className="orb w-[40rem] h-[40rem] bg-indigo-600/20 bottom-[-15%] right-[-10%] animation-delay-2000"></div>
      <div className="orb w-72 h-72 bg-pink-500/20 top-[40%] left-[60%] animation-delay-4000"></div>

      {/* Modern Glass Navbar */}
      <header className="fixed w-full z-50 top-0 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto glass-panel border-none shadow-none py-4 px-6 flex justify-between items-center rounded-2xl bg-slate-900/60 backdrop-blur-xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span onClick={() => navigate('/')} className="text-2xl font-bold tracking-tight text-white font-['Outfit'] cursor-pointer">Student<span className="text-indigo-400">Platform</span></span>
          </div>
          <div className="flex space-x-3 items-center">
            <button onClick={() => navigate('/admin/login')} className="text-slate-300 hover:text-white px-3 py-2 rounded-xl text-sm font-medium transition-colors hover:bg-white/10 hidden md:flex items-center">
              <Shield className="w-4 h-4 mr-2 text-indigo-400" /> Admin Access
            </button>
            <button onClick={() => navigate('/student/login')} className="glass-button px-5 py-2 text-sm flex items-center shadow-indigo-500/30">
              <LogIn className="w-4 h-4 mr-2" /> Student Portal
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center z-10 px-4 pt-32 pb-20 text-center">
        <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md animate-pulse-slow">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-sm font-medium text-indigo-300">Welcome to the future of conferencing</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight max-w-4xl font-['Outfit']">
          Manage your academic events <br className="hidden md:block"/>
          <span className="glass-text">with supreme elegance.</span>
        </h1>
        
        <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto font-light">
          StudentPlatform brings next-generation management tools to your conference. Experience lightning-fast workflows wrapped in a premium, glassmorphic design.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-2xl px-6">
          <button onClick={() => navigate('/student/login')} className="glass-button px-10 py-5 text-xl flex-1 w-full flex items-center justify-center shadow-indigo-500/40 group relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
             <GraduationCap className="w-6 h-6 mr-3 text-indigo-300" /> Student Portal
          </button>
          
          <button onClick={() => navigate('/admin/login')} className="glass-panel px-10 py-5 text-xl flex-1 w-full text-white hover:bg-white/15 transition-all border-white/20 flex items-center justify-center group shadow-xl">
            <Shield className="w-6 h-6 mr-3 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
            Admin Access
          </button>
        </div>
        
        {/* Features Preview */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full">
            <div className="glass-card p-6 text-left hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4 border border-indigo-500/30">
                    <Zap className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-['Outfit']">Lightning Fast</h3>
                <p className="text-slate-400">Streamlined architecture ensures instant loading and seamless transitions.</p>
            </div>
            
            <div className="glass-card p-6 text-left hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 border border-purple-500/30">
                    <Target className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-['Outfit']">High Precision</h3>
                <p className="text-slate-400">Advanced algorithms meticulously organize your submissons and reviews.</p>
            </div>
            
            <div className="glass-card p-6 text-left hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-4 border border-pink-500/30">
                    <BookOpen className="w-6 h-6 text-pink-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-['Outfit']">Academic Focus</h3>
                <p className="text-slate-400">Features tailored specifically for modern research and academic institutions.</p>
            </div>
        </div>
      </main>
      
      <footer className="z-10 border-t border-white/10 border-solid py-8 mt-auto backdrop-blur-md bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
            <p>© {new Date().getFullYear()} StudentPlatform. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy</span>
                <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms</span>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
