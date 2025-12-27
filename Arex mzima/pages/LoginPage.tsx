
import React, { useState } from 'react';
import { UserRole } from '../types';

interface Props {
  onNavigate: (page: string) => void;
  onLogin: (data: {name: string, role: UserRole}) => void;
}

const LoginPage: React.FC<Props> = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.AGENT);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulating login logic based on email suffix or selection
    setTimeout(() => {
      onLogin({ 
        name: email.split('@')[0], 
        role: email.includes('business') ? UserRole.BUSINESS : role 
      });
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden font-jakarta">
       <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl"></div>
       <div className="absolute bottom-0 left-0 -ml-64 -mb-64 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl"></div>

       <div className="w-full max-w-lg bg-white p-12 md:p-16 rounded-[48px] shadow-3xl border border-slate-100 relative z-10 animate-in zoom-in duration-500">
         <div className="text-center space-y-4 mb-10">
            <div onClick={() => onNavigate('landing')} className="w-16 h-16 bg-[#00A651] rounded-3xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-[#00A651]/20 mx-auto cursor-pointer">A</div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Please sign in to your dashboard.</p>
         </div>

         <div className="flex bg-slate-50 p-1.5 rounded-2xl mb-8">
            <button 
              onClick={() => setRole(UserRole.AGENT)}
              className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${role === UserRole.AGENT ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
            >
              Agent
            </button>
            <button 
              onClick={() => setRole(UserRole.BUSINESS)}
              className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${role === UserRole.BUSINESS ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
            >
              Business
            </button>
         </div>

         <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
               <input 
                 required
                 type="email" 
                 placeholder="your@email.com"
                 className="w-full px-8 py-5 rounded-[24px] bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-[#00A651] outline-none transition-all"
                 value={email}
                 onChange={e => setEmail(e.target.value)}
               />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Password</label>
               <input 
                 required
                 type="password" 
                 placeholder="••••••••"
                 className="w-full px-8 py-5 rounded-[24px] bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-[#00A651] outline-none transition-all"
                 value={password}
                 onChange={e => setPassword(e.target.value)}
               />
            </div>
            <button 
              disabled={isLoading}
              type="submit"
              className="w-full py-6 bg-slate-900 text-white rounded-[24px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-[#00A651] transition-all disabled:opacity-50 text-xs"
            >
              {isLoading ? 'Authenticating...' : 'Sign In Now'}
            </button>
         </form>

         <div className="mt-10 text-center">
           <button 
             onClick={() => onNavigate('register')}
             className="text-slate-400 font-black uppercase tracking-widest text-[10px] hover:text-[#00A651] transition-colors"
           >
             New to Arex? Create an account
           </button>
         </div>
       </div>
    </div>
  );
};

export default LoginPage;
