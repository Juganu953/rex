
import React, { useState } from 'react';
import { UserRole } from '../types';

interface Props {
  onNavigate: (page: string) => void;
  onRegister: (data: {name: string, role: UserRole}) => void;
}

const RegisterPage: React.FC<Props> = ({ onNavigate, onRegister }) => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>(UserRole.AGENT);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onRegister({ name: formData.name, role });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden font-jakarta">
       <div className="absolute top-0 left-0 -ml-64 -mt-64 w-[600px] h-[600px] bg-emerald-100/50 rounded-full blur-3xl"></div>
       <div className="absolute bottom-0 right-0 -mr-64 -mb-64 w-[600px] h-[600px] bg-emerald-100/50 rounded-full blur-3xl"></div>

       <div className="w-full max-w-xl bg-white p-12 md:p-16 rounded-[48px] shadow-3xl border border-slate-100 relative z-10 animate-in zoom-in duration-500">
         <div className="text-center space-y-4 mb-10">
            <div onClick={() => onNavigate('landing')} className="w-16 h-16 bg-[#00A651] rounded-3xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-[#00A651]/20 mx-auto cursor-pointer">A</div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Create Account</h1>
            <p className="text-slate-500 font-medium">Join Kenya's top engagement platform.</p>
         </div>

         <div className="flex bg-slate-50 p-1.5 rounded-2xl mb-8">
            <button 
              onClick={() => setRole(UserRole.AGENT)}
              className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${role === UserRole.AGENT ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
            >
              I am an Agent
            </button>
            <button 
              onClick={() => setRole(UserRole.BUSINESS)}
              className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${role === UserRole.BUSINESS ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
            >
              I am a Business
            </button>
         </div>

         <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
               <input 
                 required
                 type="text" 
                 placeholder="Your Full Name"
                 className="w-full px-8 py-5 rounded-[24px] bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-[#00A651] outline-none transition-all"
                 value={formData.name}
                 onChange={e => setFormData({...formData, name: e.target.value})}
               />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
               <input 
                 required
                 type="email" 
                 placeholder="your@email.com"
                 className="w-full px-8 py-5 rounded-[24px] bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-[#00A651] outline-none transition-all"
                 value={formData.email}
                 onChange={e => setFormData({...formData, email: e.target.value})}
               />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Password</label>
               <input 
                 required
                 type="password" 
                 placeholder="••••••••"
                 className="w-full px-8 py-5 rounded-[24px] bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-[#00A651] outline-none transition-all"
                 value={formData.password}
                 onChange={e => setFormData({...formData, password: e.target.value})}
               />
            </div>
            <button 
              disabled={isSubmitting}
              type="submit"
              className="w-full py-6 bg-[#00A651] text-white rounded-[24px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all disabled:opacity-50 text-xs"
            >
              {isSubmitting ? 'Creating Account...' : 'Get Started Now'}
            </button>
         </form>

         <div className="mt-10 text-center">
           <button 
             onClick={() => onNavigate('login')}
             className="text-slate-400 font-black uppercase tracking-widest text-[10px] hover:text-[#00A651] transition-colors"
           >
             Already have an account? Sign in
           </button>
         </div>
       </div>
    </div>
  );
};

export default RegisterPage;
