
import React, { useState } from 'react';

const MarketControlPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'acquisition' | 'retention' | 'network'>('acquisition');
  const businessTier = 'Professional'; // Simulated tier

  const services = [
    { 
      id: 'acquisition', 
      title: 'Acquisition War Room', 
      desc: 'Lower CPA through agent-driven referrals.',
      tier: 'Basic',
      roi: '4.2x Avg',
      icon: '🎯'
    },
    { 
      id: 'retention', 
      title: 'Retention Engine', 
      desc: 'Points & Loyalty loops for repeat buyers.',
      tier: 'Medium',
      roi: '2.8x LTV',
      icon: '💎'
    },
    { 
      id: 'network', 
      title: 'Agent Scaler', 
      desc: 'Self-onboarding organic growth portal.',
      tier: 'Basic',
      roi: 'Organic',
      icon: '🌍'
    },
    { 
      id: 'ai-foresight', 
      title: 'Strategic Foresight', 
      desc: 'AI-driven prediction of market vectors.',
      tier: 'Pro',
      roi: '92% Acc',
      icon: '⚡'
    }
  ];

  return (
    <div className="space-y-10 p-2 md:p-0 animate-in fade-in duration-700">
      {/* Strategic Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
             <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Strategic Operations</h1>
             <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/30">{businessTier} Tier</span>
          </div>
          <p className="text-slate-500 font-medium max-w-xl">
            Control your market reach, manage retention loops, and scale your organic agent network with precision tools.
          </p>
        </div>
        <div className="flex bg-white p-1.5 rounded-[28px] border border-slate-200 shadow-sm">
           {['acquisition', 'retention', 'network'].map((t) => (
             <button 
               key={t}
               onClick={() => setActiveTab(t as any)}
               className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}
             >
               {t}
             </button>
           ))}
        </div>
      </div>

      {/* Main Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div key={s.id} className="bg-white p-8 rounded-[48px] border border-slate-100 shadow-sm hover:shadow-xl transition-all space-y-6 relative overflow-hidden group">
             <div className="flex justify-between items-start relative z-10">
                <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">{s.icon}</span>
                <span className={`text-[8px] font-black uppercase px-3 py-1 rounded-full ${s.tier === 'Pro' ? 'bg-purple-100 text-purple-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  {s.tier}+ Tier
                </span>
             </div>
             <div className="space-y-2 relative z-10">
                <h4 className="text-lg font-black text-slate-900 tracking-tight">{s.title}</h4>
                <p className="text-xs text-slate-400 font-bold leading-relaxed">{s.desc}</p>
             </div>
             <div className="pt-4 flex items-center justify-between relative z-10">
                <div className="space-y-1">
                   <p className="text-[8px] font-black text-slate-300 uppercase">Impact</p>
                   <p className="text-sm font-black text-emerald-600">{s.roi}</p>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-emerald-600 transition-colors">Manage →</button>
             </div>
             <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-slate-50 rounded-full group-hover:bg-emerald-50 transition-colors"></div>
          </div>
        ))}
      </div>

      {/* Content Area Based on Active Tab */}
      <div className="bg-white rounded-[64px] border border-slate-200 shadow-sm overflow-hidden">
        {activeTab === 'acquisition' && (
          <div className="p-12 space-y-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
               <div className="space-y-6">
                  <h3 className="text-3xl font-black tracking-tighter">Cost-Effective Lead Acquisition</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Referral-based leads convert <span className="text-emerald-600 font-black">240% better</span> than cold traffic. By utilizing our agent network, you reduce your acquisition costs by an average of 71% compared to traditional social media ads.
                  </p>
                  <div className="bg-slate-900 p-8 rounded-[40px] text-white space-y-6">
                     <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">War Room Live Intel</p>
                     <div className="space-y-4">
                        <div className="flex justify-between items-end">
                           <span className="text-sm font-bold">Cold Ad CPA (Kenya Avg)</span>
                           <span className="text-slate-400 font-black">KES 1,250</span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full">
                           <div className="h-full bg-slate-500 w-full rounded-full"></div>
                        </div>
                        <div className="flex justify-between items-end">
                           <span className="text-sm font-bold">Arex Referral CPA</span>
                           <span className="text-emerald-500 font-black">KES 320</span>
                        </div>
                        <div className="h-4 w-full bg-white/10 rounded-full border border-white/5">
                           <div className="h-full bg-emerald-500 w-[26%] rounded-full shadow-lg shadow-emerald-500/50"></div>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="space-y-8">
                  <div className="bg-slate-50 p-10 rounded-[48px] border border-slate-100 space-y-6">
                     <h4 className="text-xl font-black text-slate-900">Active Missions Deployment</h4>
                     <div className="space-y-4">
                        {[
                          { name: 'WhatsApp Status Blast', leads: 420, active: true },
                          { name: 'Direct Referral Loop', leads: 185, active: true },
                          { name: 'Bounty Hunters Port', leads: 0, active: false },
                        ].map((m, i) => (
                          <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                             <div className="space-y-1">
                                <p className="text-sm font-black text-slate-900">{m.name}</p>
                                <p className="text-[10px] font-bold text-slate-400">{m.leads} Leads Generated</p>
                             </div>
                             <div className={`w-3 h-3 rounded-full ${m.active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-200'}`}></div>
                          </div>
                        ))}
                     </div>
                     <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-emerald-600 transition-all">Launch Multiplier Mission</button>
                  </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'retention' && (
          <div className="p-12 space-y-12">
             <div className="grid lg:grid-cols-2 gap-12 items-center">
               <div className="space-y-6">
                  <h3 className="text-3xl font-black tracking-tighter">Retention & Loyalty Engine</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Our points system rewards repeat actions (purchases, referrals, reviews), turning one-time buyers into loyal advocates. Tiers and personalized redemptions create lasting engagement.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="p-8 bg-blue-50 rounded-[40px] border border-blue-100 space-y-2">
                        <p className="text-3xl font-black text-blue-900">18.4%</p>
                        <p className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Churn Reduction</p>
                     </div>
                     <div className="p-8 bg-purple-50 rounded-[40px] border border-purple-100 space-y-2">
                        <p className="text-3xl font-black text-purple-900">3.2x</p>
                        <p className="text-[10px] font-black uppercase text-purple-600 tracking-widest">LTV Increase</p>
                     </div>
                  </div>
               </div>
               <div className="bg-slate-900 p-10 rounded-[48px] text-white space-y-8">
                  <h4 className="text-xl font-black">Loyalty Rulebook</h4>
                  <div className="space-y-4">
                     {[
                       { action: 'Repeat Purchase', pts: 150, reward: 'Airtime' },
                       { action: '5-Star Review', pts: 100, reward: 'Data Bundle' },
                       { action: 'Refer a Friend', pts: 250, reward: 'M-Pesa Payout' },
                     ].map((r, i) => (
                       <div key={i} className="flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-3xl group hover:bg-white/10 transition-all">
                          <div className="space-y-1">
                             <p className="text-sm font-black">{r.action}</p>
                             <p className="text-[10px] font-bold text-slate-500 uppercase">Payout: {r.reward}</p>
                          </div>
                          <div className="text-right">
                             <p className="text-emerald-500 font-black">+{r.pts} Pts</p>
                             <button className="text-[8px] font-black text-white/40 uppercase tracking-widest group-hover:text-emerald-400">Edit Rule</button>
                          </div>
                       </div>
                     ))}
                  </div>
                  <button className="w-full py-5 bg-white text-slate-900 rounded-[28px] font-black uppercase tracking-widest text-[10px] hover:bg-emerald-600 hover:text-white transition-all">Global Redemptions Settings</button>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'network' && (
          <div className="p-12 space-y-12">
             <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-emerald-50 border border-emerald-100 p-10 rounded-[48px]">
                <div className="space-y-4 text-center md:text-left">
                   <h3 className="text-3xl font-black text-emerald-900 tracking-tight leading-none">Scalable Organic Growth</h3>
                   <p className="text-emerald-700 font-medium max-w-xl">
                      Agents and affiliates onboard via your exclusive self-registration portal. Motivate them with tier-based rewards that scale as your business grows.
                   </p>
                   <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                      <div className="px-6 py-3 bg-white rounded-2xl border border-emerald-200 shadow-sm text-center">
                         <p className="text-2xl font-black text-emerald-900">4,821</p>
                         <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Total Partners</p>
                      </div>
                      <div className="px-6 py-3 bg-white rounded-2xl border border-emerald-200 shadow-sm text-center">
                         <p className="text-2xl font-black text-emerald-900">82.4%</p>
                         <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Activity Rate</p>
                      </div>
                   </div>
                </div>
                <div className="w-full md:w-80 bg-white p-8 rounded-[40px] shadow-xl border border-emerald-100 space-y-6">
                   <div className="space-y-2 text-center">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Partner Invite Link</p>
                      <div className="p-4 bg-slate-50 rounded-2xl font-mono text-xs text-slate-500 truncate">arex.ke/reg/business_724</div>
                   </div>
                   <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-emerald-500/20">Copy Portal Link</button>
                   <p className="text-[10px] text-center font-bold text-slate-400">Share this with influencers or loyal customers to build your network.</p>
                </div>
             </div>

             <div className="grid md:grid-cols-3 gap-8">
                {[
                  { name: 'Bronze Affiliate', color: 'bg-orange-50 text-orange-600', unlock: 'Self Reg', leads: '0 - 100' },
                  { name: 'Gold Partner', color: 'bg-yellow-50 text-yellow-700', unlock: 'Auto Unlock', leads: '101 - 500' },
                  { name: 'Diamond Agent', color: 'bg-slate-900 text-white', unlock: 'Interview Only', leads: '500+' },
                ].map((tier, i) => (
                  <div key={i} className={`p-10 rounded-[48px] border border-slate-100 flex flex-col justify-between h-72 shadow-sm group hover:shadow-2xl transition-all ${tier.color}`}>
                     <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Agent Class</p>
                        <h4 className="text-2xl font-black tracking-tight">{tier.name}</h4>
                     </div>
                     <div className="space-y-4">
                        <div className="flex justify-between items-end border-b border-current pb-4 opacity-50">
                           <span className="text-[10px] font-black uppercase">Leads Capacity</span>
                           <span className="font-bold text-xs">{tier.leads}</span>
                        </div>
                        <div className="flex justify-between items-end opacity-50">
                           <span className="text-[10px] font-black uppercase">Onboarding</span>
                           <span className="font-bold text-xs">{tier.unlock}</span>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        )}
      </div>

      {/* Trial to Paid Value Continuity */}
      <div className="bg-gradient-to-br from-[#00A651] to-emerald-800 p-12 rounded-[56px] text-white flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none"></div>
         <div className="space-y-6 relative z-10">
            <h3 className="text-4xl font-black tracking-tighter leading-none">Your Paid Services Matching</h3>
            <p className="text-white/80 max-w-xl font-medium leading-relaxed">
               You are currently utilizing <span className="text-white font-black underline decoration-emerald-400 underline-offset-8">Pro-Level lead scrubbing</span>. At the end of your 100-lead trial, we recommend the <span className="text-white font-black">Medium Package</span> to maintain your 72% CPA advantage.
            </p>
            <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest">
               <div className="flex items-center space-x-2"><span className="w-2 h-2 bg-white rounded-full"></span><span>Priority Lead Sort</span></div>
               <div className="flex items-center space-x-2"><span className="w-2 h-2 bg-white rounded-full"></span><span>Custom Redemption Logic</span></div>
            </div>
         </div>
         <div className="relative z-10 w-full md:w-auto">
            <button className="w-full md:w-auto px-12 py-6 bg-white text-emerald-600 rounded-[32px] font-black uppercase tracking-widest shadow-2xl hover:bg-slate-900 hover:text-white transition-all">Secure My Pro Features</button>
         </div>
      </div>
    </div>
  );
};

export default MarketControlPage;
