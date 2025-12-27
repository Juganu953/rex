
import React, { useState, useEffect } from 'react';
import ChatWidget from './components/ChatWidget';
import Layout from './components/Layout';
import MpesaModal from './components/MpesaModal';
import { UserRole } from './types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { analyzeAnalyticsAI } from './services/geminiService';

// Pages
import CampaignsPage from './pages/CampaignsPage';
import TemplatesPage from './pages/TemplatesPage';
import LeadsPage from './pages/LeadsPage';
import RewardsPage from './pages/RewardsPage';
import ProfilePage from './pages/ProfilePage';
import MarketControlPage from './pages/MarketControlPage';
import InsightsPage from './pages/InsightsPage';
import FlexibilityPage from './pages/FlexibilityPage';
import ContactPage from './pages/ContactPage';

const chartData = [
  { name: 'Week 1', revenue: 110000, leads: 420 },
  { name: 'Week 2', revenue: 155000, leads: 580 },
  { name: 'Week 3', revenue: 140000, leads: 520 },
  { name: 'Week 4', revenue: 210000, leads: 890 },
  { name: 'Week 5', revenue: 195000, leads: 750 },
  { name: 'Week 6', revenue: 245000, leads: 1120 },
];

const cpaComparison = [
  { name: 'Traditional Ads', cpa: 1250 },
  { name: 'Arex Referrals', cpa: 350 },
];

const BusinessDashboard: React.FC<{ activeTab: string, onInitiatePurchase: (name: string, amt: number) => void }> = ({ activeTab, onInitiatePurchase }) => {
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const freeLeadsRemaining = 62;

  useEffect(() => {
    if (activeTab === 'analytics') {
      setIsLoadingInsights(true);
      analyzeAnalyticsAI(chartData).then(insights => {
        setAiInsights(insights);
        setIsLoadingInsights(false);
      });
    }
  }, [activeTab]);

  if (activeTab === 'campaigns') return <MarketControlPage />;
  if (activeTab === 'leads') return <LeadsPage />;
  if (activeTab === 'insights') return <InsightsPage />;
  if (activeTab === 'flexibility') return <FlexibilityPage />;
  if (activeTab === 'packages') {
    return (
      <div className="p-8 space-y-12 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
           <div className="space-y-2">
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter">Strategic Packages Menu</h3>
              <p className="text-slate-500 font-medium italic">Select the tier that best fuels your growth ambitions.</p>
           </div>
           <div className="flex items-center space-x-3 px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Active Free Trial (100 Leads)</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { name: 'Basic', price: 3000, leads: '1,000', color: 'bg-white', text: 'text-slate-900', btn: 'bg-slate-900 text-white', features: ['WhatsApp Channels', 'Campaign Analytics', 'Standard Support'] },
             { name: 'Medium', price: 10000, leads: '10,000', color: 'bg-slate-900', text: 'text-white', btn: 'bg-emerald-600 text-white', recommended: true, features: ['Omni-Channel Support', 'ROI Attribution', 'Priority Lead Sort', 'Advanced Segmentation'] },
             { name: 'Professional', price: 25000, leads: 'Unlimited', color: 'bg-white', text: 'text-slate-900', btn: 'bg-slate-900 text-white', features: ['AI Lead Scoring', 'WhatsApp API Bridge', '24/7 Account Manager', 'Custom Integration'] },
           ].map((pkg) => (
             <div key={pkg.name} className={`p-10 rounded-[56px] border flex flex-col justify-between h-[600px] transition-all relative ${pkg.recommended ? 'border-emerald-500 shadow-3xl shadow-emerald-200 scale-105 z-10' : 'border-slate-100 shadow-sm'} ${pkg.color}`}>
               {pkg.recommended && (
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-lg">Best Value</div>
               )}
               <div className="space-y-8">
                 <div className="space-y-2">
                    <h4 className={`text-2xl font-black ${pkg.text}`}>{pkg.name} Tier</h4>
                    <p className={`${pkg.text === 'text-white' ? 'text-slate-400' : 'text-slate-500'} text-xs font-bold uppercase tracking-widest`}>{pkg.leads} Leads / Month</p>
                 </div>
                 <div className="flex items-baseline space-x-2">
                    <span className={`text-sm font-black ${pkg.text === 'text-white' ? 'text-slate-400' : 'text-slate-400'}`}>KES</span>
                    <span className={`text-6xl font-black tracking-tighter ${pkg.text}`}>{pkg.price.toLocaleString()}</span>
                    <span className={`text-xs font-bold ${pkg.text === 'text-white' ? 'text-slate-500' : 'text-slate-400'}`}>/mo</span>
                 </div>
                 <ul className="space-y-4">
                    {pkg.features.map((f, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <div className={`mt-1 w-5 h-5 rounded-full ${pkg.recommended ? 'bg-emerald-500' : 'bg-emerald-50'} flex items-center justify-center`}>
                           <svg className={`w-3 h-3 ${pkg.recommended ? 'text-white' : 'text-emerald-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                        </div>
                        <span className={`text-sm font-bold ${pkg.text === 'text-white' ? 'text-slate-300' : 'text-slate-600'}`}>{f}</span>
                      </li>
                    ))}
                 </ul>
               </div>
               <button 
                onClick={() => onInitiatePurchase(pkg.name, pkg.price)}
                className={`w-full py-5 rounded-[28px] font-black uppercase tracking-widest text-[10px] transition-all hover:scale-[1.02] shadow-xl ${pkg.btn}`}
               >
                 Upgrade to {pkg.name}
               </button>
             </div>
           ))}
        </div>
      </div>
    );
  }
  if (activeTab === 'analytics') {
    return (
      <div className="p-8 space-y-10 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
           <div className="space-y-2">
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter">Strategic Foresight Engine</h3>
              <p className="text-slate-500 font-medium italic">High-precision AI analysis of your lead delivery vectors.</p>
           </div>
           <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-600 transition-all shadow-xl">Export ROI Audit</button>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-slate-200 space-y-8 shadow-sm">
            <h3 className="text-2xl font-black text-slate-900">Lead Growth Performance</h3>
            <div className="h-[450px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorLea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00A651" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#00A651" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} />
                  <Area type="monotone" dataKey="leads" stroke="#00A651" strokeWidth={5} fillOpacity={1} fill="url(#colorLea)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-8">
            <div className="bg-slate-900 p-10 rounded-[48px] text-white space-y-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
              <div className="flex items-center space-x-3 relative z-10">
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg">⚡</div>
                <h4 className="text-xl font-black">AI Revenue Insights</h4>
              </div>
              {isLoadingInsights ? (
                <div className="space-y-6 animate-pulse"><div className="h-4 bg-white/10 rounded w-full"></div><div className="h-4 bg-white/10 rounded w-3/4"></div></div>
              ) : (
                <div className="space-y-6 relative z-10">
                  {aiInsights.map((insight, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-5 rounded-3xl">
                      <p className="text-sm font-bold text-slate-300">
                        <span className="text-emerald-500 font-black mr-2">#{i+1}</span> {insight}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-10 animate-in fade-in duration-500">
      <div className="bg-slate-900 rounded-[56px] p-12 text-white relative overflow-hidden shadow-3xl shadow-emerald-900/10 border-b-8 border-emerald-600">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
               <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Live Growth Network Active</span>
            </div>
            <h2 className="text-5xl font-black tracking-tighter leading-[0.9]">
              Acquire High-Quality Leads at <span className="text-emerald-500 italic">Lower Costs</span> than Traditional Ads.
            </h2>
            <div className="space-y-4">
              <p className="text-slate-300 text-lg font-medium leading-relaxed">
                Stop overpaying for cold traffic. Arex utilizes <span className="text-white font-black underline decoration-emerald-500 underline-offset-8">agent-driven referrals</span> to deliver warm, qualified prospects that convert better and spend more.
              </p>
              <p className="text-slate-400 text-sm font-bold italic leading-relaxed">
                "Referred leads spend 25% more over their lifetime. Our points-based incentives motivate 47k+ agents to drive only your best prospects."
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button onClick={() => activeTab !== 'packages' && onInitiatePurchase('Medium Tier', 10000)} className="w-full sm:w-auto px-10 py-5 bg-emerald-600 text-white rounded-[32px] font-black uppercase tracking-widest hover:bg-white hover:text-emerald-600 transition-all shadow-2xl">Boost Campaign ROI</button>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-[48px] p-8 space-y-6 backdrop-blur-sm">
             <div className="flex items-center justify-between">
                <h4 className="text-lg font-black tracking-tight">Arex vs. Cold Ads (CPA)</h4>
                <span className="text-[9px] font-black uppercase text-emerald-500">72% Savings Recorded</span>
             </div>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={cpaComparison} layout="vertical" margin={{ left: 20 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                      <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{borderRadius: '24px', border: 'none', background: '#0f172a', color: '#fff'}} />
                      <Bar dataKey="cpa" radius={[0, 20, 20, 0]} barSize={32}>
                         {cpaComparison.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.name === 'Arex Referrals' ? '#10b981' : '#334155'} />
                         ))}
                      </Bar>
                   </BarChart>
                </ResponsiveContainer>
             </div>
             <p className="text-[10px] text-center font-bold text-slate-500 uppercase tracking-widest">Calculated across 1,200+ Kenyan Business Campaigns</p>
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-100 rounded-[40px] p-10 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="space-y-2">
            <h3 className="text-2xl font-black text-emerald-900 tracking-tight">You're currently in Trial Mode.</h3>
            <p className="text-emerald-700 font-medium max-w-xl">
              Experience full "Pro Tier" functionality during your first 100 leads. Your agents are currently earning <span className="text-emerald-900 font-black">2x multipliers</span>.
            </p>
         </div>
         <div className="flex flex-col items-center gap-3">
            <div className="text-center">
               <p className="text-3xl font-black text-emerald-900">{freeLeadsRemaining}</p>
               <p className="text-[9px] font-black uppercase text-emerald-600 tracking-widest">Leads Remaining</p>
            </div>
            <div className="w-40 h-2 bg-emerald-200 rounded-full overflow-hidden">
               <div className="h-full bg-emerald-600" style={{ width: `${(freeLeadsRemaining/100)*100}%` }}></div>
            </div>
         </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard' | 'contact'>('landing');
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [userRole, setUserRole] = useState<UserRole>(UserRole.BUSINESS);
  
  // Payment Modal State
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [pendingPlan, setPendingPlan] = useState<{name: string, amount: number} | null>(null);

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setView('dashboard');
    }, 1000);
  };

  const initiatePlanPurchase = (name: string, amount: number) => {
    setPendingPlan({ name, amount });
    setIsPayModalOpen(true);
  };

  const handlePaymentSuccess = (receipt: string) => {
    setIsPayModalOpen(false);
    setView('dashboard');
    setActiveTab('home'); // Go home after payment
  };

  const handleLogout = () => {
    setView('landing');
    setActiveTab('home');
    setUserRole(UserRole.BUSINESS);
  };

  const LandingNav = () => (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-slate-100 px-6 h-24 flex items-center">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <button onClick={() => setView('landing')} className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-[#00A651] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-200">A</div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">Arex Ltd</span>
        </button>
        <div className="hidden lg:flex items-center space-x-8 text-sm font-bold text-slate-600 uppercase tracking-widest">
          <a href="/#about" onClick={() => setView('landing')} className="hover:text-emerald-600 transition-colors">About Arex</a>
          <a href="/#testimonials" onClick={() => setView('landing')} className="hover:text-emerald-600 transition-colors">Testimonials</a>
          <a href="/#pricing" onClick={() => setView('landing')} className="hover:text-emerald-600 transition-colors">Pricing Menu</a>
          <button onClick={() => setView('contact')} className={`transition-colors font-bold uppercase tracking-widest ${view === 'contact' ? 'text-emerald-600' : 'hover:text-emerald-600 text-slate-600'}`}>Contact Us</button>
          <button 
            onClick={() => { setUserRole(UserRole.BUSINESS); setView('dashboard'); }}
            className="bg-slate-900 text-white px-8 py-3 rounded-full hover:bg-emerald-600 transition-all duration-300 shadow-xl shadow-slate-200"
          >
            Login
          </button>
        </div>
        <div className="lg:hidden">
           <button className="p-2 text-slate-900"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg></button>
        </div>
      </div>
    </nav>
  );

  const LandingFooter = () => (
    <footer className="bg-slate-900 py-32 px-10 border-t border-white/5 text-white">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <div className="w-10 h-10 bg-[#00A651] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">A</div>
              <span className="text-2xl font-black tracking-tighter">Arex Ltd</span>
            </div>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-relaxed">
              Empowering Kenya's Referral Economy <br /> Since 2025 • Nairobi, Kenya
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end space-y-8">
             <div className="flex space-x-6">
                {['facebook', 'instagram', 'linkedin', 'twitter'].map((social) => (
                  <a key={social} href={`#${social}`} className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 hover:bg-[#00A651] hover:scale-110 transition-all duration-300 group">
                     <span className="text-[10px] font-black uppercase tracking-tighter group-hover:text-white opacity-60 group-hover:opacity-100">{social.charAt(0)}</span>
                  </a>
                ))}
             </div>
             <div className="flex flex-wrap justify-center gap-10 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <button onClick={() => alert('Referral Terms of Service: Compliant with Kenyan Data Protection Act 2019.')} className="hover:text-emerald-500 transition-all">Terms of Service</button>
              <button onClick={() => alert('Privacy Policy: KDPA Encrypted Data Storage.')} className="hover:text-emerald-500 transition-all">Privacy Policy</button>
              <button onClick={() => { setUserRole(UserRole.AGENT); setView('dashboard'); }} className="text-emerald-500 underline decoration-emerald-500 underline-offset-8">Agent Demo Mode</button>
            </div>
          </div>
        </div>

        <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">© 2025 Arex Ltd. All rights reserved.</p>
          <p className="text-[8px] font-bold text-slate-600 uppercase tracking-[0.2em]">KDPA 2019 Compliant Platform • Nairobi West HQ</p>
        </div>
      </div>
    </footer>
  );

  if (view === 'dashboard') {
    return (
      <Layout 
        role={userRole} 
        setRole={setUserRole} 
        userName={formData.name || (userRole === UserRole.AGENT ? "Juma Bakari" : "Growth Partner")}
        activePage={activeTab}
        onNavigate={setActiveTab}
        onLogout={handleLogout}
      >
        {userRole === UserRole.BUSINESS ? (
          <BusinessDashboard activeTab={activeTab} onInitiatePurchase={initiatePlanPurchase} />
        ) : (
          <RewardsPage />
        )}
        <ChatWidget />
        {isPayModalOpen && pendingPlan && (
          <MpesaModal 
            isOpen={isPayModalOpen}
            onClose={() => setIsPayModalOpen(false)}
            onSuccess={handlePaymentSuccess}
            planName={pendingPlan.name}
            amount={pendingPlan.amount}
          />
        )}
      </Layout>
    );
  }

  if (view === 'contact') {
    return (
      <div className="bg-white min-h-screen text-slate-900 selection:bg-emerald-100">
        <LandingNav />
        <div className="pt-32">
          <ContactPage />
        </div>
        <LandingFooter />
        <ChatWidget />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-emerald-100 relative overflow-x-hidden">
      <LandingNav />

      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6 relative overflow-hidden bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10 animate-in fade-in zoom-in duration-700">
          <div className="inline-flex items-center px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 mx-auto">
            <span className="w-2 h-2 bg-emerald-600 rounded-full mr-3 animate-pulse"></span>
            Unlock Your First 100 Leads Free
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.9]">
            Generate Leads. <br /> <span className="text-emerald-600">Close Deals.</span> <br /> Make Money.
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Reach your first 100 customers <span className="text-slate-900 font-bold underline decoration-emerald-200 underline-offset-4">for free</span>.
          </p>
          
          <div className="bg-white p-4 rounded-[40px] border border-slate-200 shadow-2xl shadow-emerald-100 max-w-3xl mx-auto">
            <form onSubmit={handleTrialSubmit} className="flex flex-col md:flex-row gap-4">
              <input required type="text" placeholder="Your Name" className="flex-1 px-8 py-5 rounded-[28px] bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-lg" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              <input required type="email" placeholder="Work Email" className="flex-1 px-8 py-5 rounded-[28px] bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-lg" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              <button type="submit" disabled={isSubmitting} className="bg-emerald-600 text-white px-12 py-5 rounded-[28px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl text-base">
                {isSubmitting ? 'Starting...' : 'Claim My 100 Leads'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em]">Our Mission</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9]">
              Revolutionizing <br /> <span className="text-emerald-500">Kenyan Growth</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-xl">
              Arex Ltd was founded in Nairobi with a simple vision: to turn word-of-mouth trust into a scalable business asset. We empower businesses to grow through verified agent networks while providing thousands of Kenyans with high-value earning opportunities.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
               <div className="space-y-2">
                  <p className="text-4xl font-black text-white">47k+</p>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Agents</p>
               </div>
               <div className="space-y-2">
                  <p className="text-4xl font-black text-white">KES 12M+</p>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Paid Out in 2024</p>
               </div>
            </div>
          </div>
          <div className="bg-white/5 p-12 rounded-[56px] border border-white/10 space-y-8">
             <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg">🌍</div>
             <h3 className="text-2xl font-black tracking-tight">Multi-Channel Impact</h3>
             <p className="text-slate-400 font-medium leading-relaxed">
                Whether it's a WhatsApp Status blast or a direct Email campaign, Arex ensures your message hits the right inbox through a human-first approach that traditional automated ads can never replicate.
             </p>
             <ul className="space-y-4">
                {['Direct Referral Trust', 'Real-time AI Verification', 'Instant M-Pesa Redemptions'].map((item, i) => (
                   <li key={i} className="flex items-center space-x-3 text-sm font-bold">
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                      <span>{item}</span>
                   </li>
                ))}
             </ul>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-4">
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.4em]">Voices of Growth</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900">Success Stories</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
             {[
               { name: "Sarah M.", role: "Founder, Nairobi Retail", text: "Arex transformed our customer acquisition. We went from KES 1,500 CPA to just KES 400 using their agent missions.", avatar: "S" },
               { name: "Johnstone O.", role: "CEO, Sky Properties", text: "Verified leads are the lifeblood of real estate. Arex delivers warm prospects that actually answer the phone.", avatar: "J" },
               { name: "Amina A.", role: "Elite Agent (Diamond)", text: "I've earned enough to pay my university fees just by sharing campaigns on WhatsApp. It's life-changing.", avatar: "A" }
             ].map((test, i) => (
               <div key={i} className="bg-white p-12 rounded-[56px] border border-slate-200 shadow-sm space-y-8 hover:shadow-xl transition-all">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center font-black text-xl">{test.avatar}</div>
                  <p className="text-lg font-medium text-slate-600 italic leading-relaxed">"{test.text}"</p>
                  <div>
                     <p className="font-black text-slate-900">{test.name}</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{test.role}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-32 px-6 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.4em]">Strategic Plans</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900">Choose Your Growth Tier</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-12 rounded-[56px] border border-slate-100 bg-white flex flex-col hover:border-emerald-200 transition-all duration-500 h-full">
              <div className="flex-1">
                <h3 className="text-2xl font-black mb-2 text-slate-900">Basic</h3>
                <p className="text-slate-500 text-sm font-medium mb-10 leading-relaxed">Perfect for small businesses or those just getting started.</p>
                <div className="flex items-baseline space-x-2 mb-12">
                  <span className="text-sm font-black text-slate-400">KES</span>
                  <span className="text-6xl font-black tracking-tighter text-slate-900">3,000</span>
                  <span className="text-xs font-bold text-slate-400">/mo</span>
                </div>
                <ul className="space-y-4 mb-12">
                  {['Up to 1,000 leads/month', 'WhatsApp channels', 'Campaign analytics', 'Email support'].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center"><svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg></div>
                      <span className="text-sm font-bold text-slate-600">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => initiatePlanPurchase('Basic Tier', 3000)} className="w-full py-5 rounded-3xl font-black uppercase tracking-widest bg-slate-900 text-white hover:bg-emerald-600 transition-all">Select Basic</button>
            </div>
            {/* Medium Tier */}
            <div className="p-12 rounded-[56px] bg-slate-900 text-white flex flex-col shadow-3xl shadow-emerald-200 relative md:scale-105 border-2 border-emerald-500 h-full">
              <div className="flex-1">
                 <h3 className="text-2xl font-black mb-2">Medium</h3>
                 <p className="text-slate-400 text-sm font-medium mb-10">Scaling reach with automation.</p>
                 <div className="flex items-baseline space-x-2 mb-12">
                  <span className="text-sm font-black text-slate-400">KES</span>
                  <span className="text-6xl font-black tracking-tighter">10,000</span>
                  <span className="text-xs font-bold text-slate-400">/mo</span>
                </div>
                <ul className="space-y-4 mb-12">
                  {['Up to 10k leads/month', 'Omni-channel Support', 'ROI Attribution', 'Priority Support'].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center"><svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg></div>
                      <span className="text-sm font-bold text-slate-300">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => initiatePlanPurchase('Medium Tier', 10000)} className="w-full py-5 rounded-3xl font-black uppercase tracking-widest bg-emerald-600 text-white">Select Medium</button>
            </div>
            {/* Pro Tier */}
            <div className="p-12 rounded-[56px] border border-slate-100 bg-white flex flex-col h-full">
              <div className="flex-1">
                <h3 className="text-2xl font-black mb-2 text-slate-900">Professional</h3>
                <p className="text-slate-500 text-sm font-medium mb-10">Enterprise-grade performance.</p>
                <div className="flex items-baseline space-x-2 mb-12">
                  <span className="text-sm font-black text-slate-400">KES</span>
                  <span className="text-6xl font-black tracking-tighter text-slate-900">25,000</span>
                  <span className="text-xs font-bold text-slate-400">/mo</span>
                </div>
                <ul className="space-y-4 mb-12">
                  {['Unlimited Leads', 'AI Lead Scoring', 'Official API Bridge', '24/7 Account Manager'].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center"><svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg></div>
                      <span className="text-sm font-bold text-slate-600">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => initiatePlanPurchase('Pro Tier', 25000)} className="w-full py-5 rounded-3xl font-black uppercase tracking-widest bg-slate-900 text-white">Select Pro</button>
            </div>
          </div>
        </div>
      </section>

      <LandingFooter />

      {isPayModalOpen && pendingPlan && (
        <MpesaModal 
          isOpen={isPayModalOpen}
          onClose={() => setIsPayModalOpen(false)}
          onSuccess={handlePaymentSuccess}
          planName={pendingPlan.name}
          amount={pendingPlan.amount}
        />
      )}
      <ChatWidget />
    </div>
  );
};

export default App;
