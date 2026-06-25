
import React from 'react';
import { LogIn, Github, Mail, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="flex min-h-screen flex-col md:flex-row overflow-hidden">
      {/* Left side: Hero */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1620712943543-bcc4628c7190?auto=format&fit=crop&q=80&w=1000" 
            alt="AI Concept"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-cyan-500/20" />
        </div>
        <div className="relative z-10 text-center px-12">
          <div className="mb-6 inline-flex p-4 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-xl">
             <ShieldCheck className="w-12 h-12 text-cyan-400" />
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-4">Smart Life <span className="text-cyan-400 italic">OS</span></h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Experience the next generation of home management powered by predictive AI agents.
          </p>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-950">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold">Welcome back</h2>
            <p className="mt-2 text-slate-400">Log in to your intelligent habitat.</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={onLogin}
              className="w-full flex items-center justify-center gap-3 bg-white text-slate-950 py-3 px-4 rounded-2xl font-semibold transition-all hover:bg-slate-200"
            >
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
              Continue with Google
            </button>
            <button 
              onClick={onLogin}
              className="w-full flex items-center justify-center gap-3 bg-slate-800 text-white py-3 px-4 rounded-2xl font-semibold transition-all border border-slate-700 hover:bg-slate-700"
            >
              <Github className="w-5 h-5" />
              Continue with GitHub
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-800"></span></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-950 px-2 text-slate-500">Or continue with</span></div>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Email address</label>
              <input 
                type="email" 
                placeholder="name@example.com"
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition-all"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-3 px-4 rounded-2xl font-bold transition-all shadow-lg shadow-cyan-900/20"
            >
              Sign in
            </button>
          </form>

          <p className="text-center text-sm text-slate-500">
            Don't have an account? <a href="#" className="text-cyan-400 hover:underline">Request access</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
