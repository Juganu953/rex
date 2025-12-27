
import React, { useState } from 'react';

const FlexibilityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rules' | 'integration' | 'local'>('rules');

  const ruleExamples = [
    { title: 'High-Value Bounty', action: 'Direct Sale > 5k', pts: 500, reward: 'M-Pesa Multiplier' },
    { title: 'Community Spark', action: 'WhatsApp Status Share', pts: 50, reward: 'Data Bundle' },
    { title: 'Advocacy Loop', action: '5 Referees Sign Up', pts: 1000, reward: 'Premium Subscription' },
  ];

  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Flexibility & Customization</h1>
          <p className="text-slate-500 font-medium italic">Adapt the Arex engine to your unique business DNA.</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-[24px] border border-slate-200 shadow-sm">
           {['rules', 'integration', 'local'].map((t) => (
             <button 
               key={t}
               onClick={() => setActiveTab(t as any)}
               className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}
             >
               {t === 'rules' ? 'Rules Engine' : t === 'integration' ? 'Automation' : 'Local Relevance'}
             </button>
           ))}
        </div>
      </div>

      {activeTab === 'rules' && (
        <div className="space-y-12 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-white p-12 rounded-[56px] border border-slate-200 shadow-sm grid lg:grid-cols-2 gap-12 items-center">
             <div className="space-y-6">
                <h3 className="text-3xl font-black tracking-tight leading-none text-slate-900">Program Adaptability</h3>
                <p className="text-slate-500 text-lg font-medium leading-relaxed">
                   Arex programs are not one-size-fits-all. Custom points rules, varying reward types (M-Pesa, Airtime, or Loyalty Points), and bespoke tasks ensure your campaign remains <span className="text-emerald-600 font-black">critically relevant</span> in competitive markets like Kenya.
                </p>
                <div className="flex items-center space-x-4">
                   <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-xl">🎮</div>
                   <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Motivational Gamification Enabled</p>
                </div>
             </div>
             <div className="bg-slate-900 p-10 rounded-[48px] text-white space-y-8 shadow-2xl">
                <div className="flex justify-between items-center">
                   <h4 className="text-xl font-black">Live Ruleset Preview</h4>
                   <button className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] underline">Add New Rule</button>
                </div>
                <div className="space-y-4">
                   {ruleExamples.map((rule, i) => (
                      <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl flex justify-between items-center hover:bg-white/10 transition-all cursor-pointer">
                         <div className="space-y-1">
                            <p className="text-sm font-black">{rule.title}</p>
                            <p className="text-[10px] font-bold text-slate-500 uppercase">{rule.action}</p>
                         </div>
                         <div className="text-right">
                            <p className="text-emerald-500 font-black">+{rule.pts} Pts</p>
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{rule.reward}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'integration' && (
        <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-12 rounded-[56px] text-white shadow-2xl relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-10"></div>
             <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                   <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center text-3xl">⚙️</div>
                   <h3 className="text-4xl font-black tracking-tighter">Seamless Integration & Automation</h3>
                   <p className="text-slate-300 text-lg font-medium leading-relaxed">
                      The Arex engine integrates with enterprise tools (CRM, Campaigns) for <span className="text-emerald-400 font-black">fully autonomous operations</span>. 
                      Streamline your points awarding, automated WhatsApp notifications, and redemptions without manual intervention.
                   </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                   {[
                     { label: 'Auto-Sync', value: '1,200+', desc: 'Events Per Minute', color: 'bg-white/5 border-white/10' },
                     { label: 'Uptime', value: '99.98%', desc: 'API Bridge Health', color: 'bg-emerald-500/10 border-emerald-500/20' },
                     { label: 'Latency', value: '<250ms', desc: 'Trigger Response', color: 'bg-blue-500/10 border-blue-500/20' },
                     { label: 'Compliance', value: 'GDPR/KDA', desc: 'Local Data Shield', color: 'bg-purple-500/10 border-purple-500/20' },
                   ].map((stat, i) => (
                      <div key={i} className={`p-8 rounded-[40px] border ${stat.color} space-y-2`}>
                         <p className="text-3xl font-black tracking-tighter">{stat.value}</p>
                         <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.label}</p>
                         <p className="text-[9px] font-bold text-slate-500 italic uppercase">{stat.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'local' && (
        <div className="space-y-12 animate-in fade-in zoom-in duration-500">
          <div className="bg-emerald-50 p-12 rounded-[56px] border border-emerald-100 flex flex-col md:flex-row items-center gap-12">
             <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-3">
                   <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-2xl">🇰🇪</div>
                   <h3 className="text-3xl font-black text-emerald-900 tracking-tight">Local Relevance & Community Growth</h3>
                </div>
                <p className="text-emerald-700 text-lg font-medium leading-relaxed">
                   Arex leverages Kenya's unique <span className="text-emerald-900 font-black underline decoration-emerald-300 underline-offset-8">referral-heavy culture</span>. By offering specific M-Pesa redemptions and KRA-compliant reward distribution, your portal amplifies local trust and word-of-mouth adoption.
                </p>
                <div className="flex gap-4 pt-4">
                   <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-emerald-200">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Payout Vector</p>
                      <p className="text-sm font-black text-emerald-600">M-Pesa Express</p>
                   </div>
                   <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-emerald-200">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Compliance</p>
                      <p className="text-sm font-black text-emerald-600">Kenyan KDA Ready</p>
                   </div>
                </div>
             </div>
             <div className="w-full md:w-96 bg-white p-10 rounded-[48px] shadow-2xl border border-emerald-100 space-y-8">
                <h4 className="text-xl font-black text-emerald-900">Customized Redemption Rules</h4>
                <div className="space-y-6">
                   <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                      <span>Min M-Pesa Withdrawal</span>
                      <span className="text-emerald-600">KES 50</span>
                   </div>
                   <div className="h-px bg-slate-100"></div>
                   <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                      <span>Airtime Multiplier</span>
                      <span className="text-emerald-600">1.2x Pts</span>
                   </div>
                   <div className="h-px bg-slate-100"></div>
                   <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                      <span>Referrer Reward Cap</span>
                      <span className="text-emerald-600">KES 10k / Mo</span>
                   </div>
                </div>
                <button className="w-full py-5 bg-emerald-600 text-white rounded-[28px] font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-500/20 hover:bg-slate-900 transition-all">Update Local Rules</button>
             </div>
          </div>
        </div>
      )}

      {/* Value Summary Section */}
      <div className="grid md:grid-cols-2 gap-8">
         <div className="bg-white p-12 rounded-[56px] border border-slate-200 shadow-sm space-y-6 hover:border-emerald-500 transition-all group">
            <h3 className="text-3xl font-black text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">Measurable Results</h3>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
               Every customization choice is backed by <span className="text-slate-900 font-black">quantifiable ROI analytics</span>. Optimize your points distribution in real-time to focus on the highest performing customer segments.
            </p>
            <div className="flex items-center space-x-6 pt-4">
               <div>
                  <p className="text-2xl font-black text-slate-900">71%</p>
                  <p className="text-[8px] font-black uppercase text-slate-400">Lower CPA</p>
               </div>
               <div className="w-px h-10 bg-slate-100"></div>
               <div>
                  <p className="text-2xl font-black text-slate-900">4.2x</p>
                  <p className="text-[8px] font-black uppercase text-slate-400">Marketing ROI</p>
               </div>
            </div>
         </div>

         <div className="bg-slate-900 p-12 rounded-[56px] text-white space-y-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
            <h3 className="text-3xl font-black tracking-tight relative z-10">High-ROI Culture</h3>
            <p className="text-slate-400 text-lg font-medium leading-relaxed relative z-10">
               Arex doesn't just provide a tool; it provides an ecosystem. By tapping into local behavior with <span className="text-emerald-400 font-black">customized rewards</span>, you turn casual shoppers into dedicated brand ambassadors.
            </p>
            <button className="bg-emerald-600 text-white px-10 py-5 rounded-[32px] font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-emerald-600 transition-all relative z-10 shadow-2xl">Start Customizing My Portal</button>
         </div>
      </div>
    </div>
  );
};

export default FlexibilityPage;
