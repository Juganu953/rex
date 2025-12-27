
import React, { useState } from 'react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  setRole: (role: UserRole) => void;
  userName: string;
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, role, userName, activePage, onNavigate, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const agentMenu = [
    { id: 'home', label: 'Command Hub', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'campaigns', label: 'Bounty Missions', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
    { id: 'templates', label: 'AI Blast Toolkit', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { id: 'leads', label: 'Lead Ledger', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
    { id: 'rewards', label: 'M-Pesa Payouts', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  const businessMenu = [
    { id: 'home', label: 'Lead Growth', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'campaigns', label: 'Market Control', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
    { id: 'packages', label: 'Subscription & Plans', icon: 'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z' },
    { id: 'analytics', label: 'Strategic Foresight', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: 'leads', label: 'CRM / Closed', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
    { id: 'insights', label: 'Insights & Analytics', icon: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z' },
    { id: 'flexibility', label: 'Flexibility & Customization', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0' },
  ];

  const menuItems = role === UserRole.BUSINESS ? businessMenu : agentMenu;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-jakarta">
      {/* Sidebar Desktop */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col hidden lg:flex shadow-2xl relative z-30">
        <div className="p-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#00A651] rounded-xl flex items-center justify-center font-black text-white shadow-lg">A</div>
            <h1 className="text-xl font-black tracking-tighter">Arex Ltd</h1>
          </div>
          <div className="mt-4 px-3 py-1 bg-white/10 rounded-full border border-white/5 inline-block">
             <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400">{role} Account</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 py-4">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center px-4 py-4 rounded-2xl font-black text-sm transition-all ${
                activePage === item.id ? 'bg-[#00A651] text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5 mx-4 mb-4">
           <button onClick={onLogout} className="flex items-center space-x-3 text-slate-500 hover:text-red-400 font-bold transition-colors">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
             <span>Logout</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-hidden relative">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="flex items-center space-x-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              {menuItems.find(i => i.id === activePage)?.label || 'Workspace'}
            </h2>
          </div>
          <div className="flex items-center space-x-4 text-right">
            <div>
              <p className="text-sm font-black text-slate-900 tracking-tight">{userName}</p>
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Active {role}</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 shadow-sm flex items-center justify-center font-black text-emerald-600">
              {userName.charAt(0)}
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto min-h-full flex flex-col">
            <div className="flex-1">
              {children}
            </div>
            {/* Minimal Workspace Footer */}
            <footer className="py-10 px-8 border-t border-slate-100 mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
               <div className="flex items-center space-x-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  <button onClick={() => alert('Referral Terms of Service - Arex Ltd')} className="hover:text-emerald-600 transition-all">Terms</button>
                  <button onClick={() => alert('Privacy Policy - KDPA 2019 Compliant')} className="hover:text-emerald-600 transition-all">Privacy</button>
                  <span className="text-slate-200">|</span>
                  <span>© 2025 Arex Ltd</span>
               </div>
               <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                  <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest">Secure Cloud Connected</span>
               </div>
            </footer>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-slate-900/50 z-[100] lg:hidden backdrop-blur-sm transition-opacity" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="w-4/5 h-full bg-slate-900 p-8 flex flex-col animate-in slide-in-from-left duration-300" onClick={e => e.stopPropagation()}>
               <div className="flex justify-between items-center mb-10 text-white">
                 <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#00A651] rounded-xl flex items-center justify-center font-black">A</div>
                    <span className="font-black text-xl">Arex Suite</span>
                 </div>
                 <button onClick={() => setIsMobileMenuOpen(false)}>
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                 </button>
               </div>
               <nav className="flex-1 space-y-2">
                  {menuItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => { onNavigate(item.id); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center px-6 py-4 rounded-2xl font-black text-sm transition-all ${
                        activePage === item.id ? 'bg-[#00A651] text-white shadow-lg' : 'text-slate-400'
                      }`}
                    >
                      <svg className="w-5 h-5 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={item.icon} /></svg>
                      {item.label}
                    </button>
                  ))}
               </nav>
               <button onClick={onLogout} className="mt-10 text-slate-500 px-6 py-4 font-bold border-t border-white/5">
                 Sign Out
               </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Layout;
