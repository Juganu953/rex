
import React, { useState } from 'react';
import { generateMarketingCopy } from '../services/geminiService';

const CampaignsPage: React.FC = () => {
  const [activeMission, setActiveMission] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [deployedCopy, setDeployedCopy] = useState<any[]>([]);

  const missions = [
    { 
      id: 1, 
      title: 'Q1 WhatsApp Flash Sale', 
      business: 'Arex Retail Pro', 
      bounty: 'KES 250', 
      rewardType: 'Per Conversion',
      urgency: 'High',
      desc: 'Promoting premium fashion imports via WhatsApp status and FB groups.',
      socials: ['whatsapp', 'facebook', 'instagram']
    },
    { 
      id: 2, 
      title: 'Sky Property Leads', 
      business: 'Sky Properties Ltd', 
      bounty: 'KES 500', 
      rewardType: 'Per Qualified Lead',
      urgency: 'Critical',
      desc: 'High-value real estate inquiries for the new Nairobi West development.',
      socials: ['facebook', 'twitter', 'tiktok']
    },
    { 
      id: 3, 
      title: 'SME Automation Drive', 
      business: 'Arex Cloud', 
      bounty: 'KES 150', 
      rewardType: 'Per Signup',
      urgency: 'Normal',
      desc: 'B2B outreach for cloud accounting software.',
      socials: ['whatsapp', 'linkedin', 'twitter']
    }
  ];

  const handleDeploy = async (mission: any) => {
    setActiveMission(mission.id);
    setIsGenerating(true);
    try {
      const copy = await generateMarketingCopy(mission.title, mission.desc, 'Pro');
      setDeployedCopy(copy);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const socialIcons: Record<string, string> = {
    whatsapp: '📱',
    facebook: '👥',
    instagram: '📸',
    tiktok: '🎵',
    twitter: '🐦',
    linkedin: '👔'
  };

  return (
    <div className="space-y-10 p-2 md:p-0">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
         <div className="space-y-1">
           <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Lead Generation War Room</h1>
           <p className="text-slate-500 font-medium italic">Aggressive missions. High rewards. Real money.</p>
         </div>
         <div className="flex space-x-3">
            <div className="bg-orange-50 border border-orange-100 px-6 py-3 rounded-2xl flex items-center space-x-3">
               <span className="text-orange-600 animate-pulse font-black">● LIVE</span>
               <p className="text-xs font-black text-orange-900 uppercase tracking-widest">Total Bounty Pool: KES 4.2M</p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {missions.map(m => (
          <div key={m.id} className={`bg-white rounded-[56px] border-4 transition-all overflow-hidden ${activeMission === m.id ? 'border-[#00A651] shadow-2xl' : 'border-slate-100 hover:border-slate-200 shadow-sm'}`}>
             <div className="p-10 md:p-12">
                <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                   <div className="flex-1 space-y-6">
                      <div className="flex items-center space-x-3">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${m.urgency === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                          {m.urgency} Urgency
                        </span>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Client: {m.business}</span>
                      </div>
                      <h3 className="text-4xl font-black text-slate-900 tracking-tight">{m.title}</h3>
                      <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">{m.desc}</p>
                      
                      <div className="flex flex-wrap gap-4">
                        {m.socials.map(s => (
                          <div key={s} className="flex items-center space-x-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                             <span className="text-xl">{socialIcons[s]}</span>
                             <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s}</span>
                          </div>
                        ))}
                      </div>
                   </div>

                   <div className="w-full md:w-auto flex flex-col items-center justify-center p-10 bg-slate-900 rounded-[48px] text-white space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500">Bounty Reward</p>
                      <p className="text-5xl font-black tracking-tighter">{m.bounty}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.rewardType}</p>
                      <button 
                        onClick={() => handleDeploy(m)}
                        className="w-full py-5 bg-[#00A651] text-white rounded-[24px] font-black uppercase tracking-widest hover:bg-white hover:text-emerald-600 transition-all shadow-xl shadow-emerald-500/20"
                      >
                        Deploy Mission
                      </button>
                   </div>
                </div>

                {activeMission === m.id && (
                  <div className="mt-12 pt-12 border-t border-slate-100 animate-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center justify-between mb-8">
                      <h4 className="text-2xl font-black text-slate-900">AI Tactical Blast Assets</h4>
                      <p className="text-xs font-bold text-slate-400">Post these across your linked socials to start collecting bounties.</p>
                    </div>

                    {isGenerating ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="h-64 bg-slate-50 rounded-[40px] animate-pulse"></div>
                        <div className="h-64 bg-slate-50 rounded-[40px] animate-pulse [animation-delay:0.2s]"></div>
                        <div className="h-64 bg-slate-50 rounded-[40px] animate-pulse [animation-delay:0.4s]"></div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {deployedCopy.map((copy, idx) => (
                          <div key={idx} className="bg-slate-50 p-8 rounded-[40px] border border-slate-100 space-y-6 flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all">
                             <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                   <span className="text-2xl">{socialIcons[copy.platform.toLowerCase()] || '📢'}</span>
                                   <span className="text-[10px] font-black uppercase text-slate-400">{copy.type}</span>
                                </div>
                                <p className="text-sm font-medium leading-relaxed text-slate-600 italic">"{copy.content}"</p>
                             </div>
                             <div className="pt-4 flex gap-2">
                                <button 
                                  onClick={() => alert('Posting to ' + copy.platform + '...')}
                                  className="flex-1 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-600 transition-all"
                                >
                                  Blast Post
                                </button>
                                <button 
                                  onClick={() => { navigator.clipboard.writeText(copy.content); alert('Copied!'); }}
                                  className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-900"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
                                </button>
                             </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
             </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-[#00A651] to-emerald-800 p-12 rounded-[56px] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
         <div className="space-y-4">
            <h3 className="text-4xl font-black tracking-tight leading-none">Your Performance Metrics</h3>
            <p className="text-white/80 max-w-xl font-medium">You are currently in the <span className="text-white font-black">Top 5% of Agents</span> for the Nairobi Real Estate mission. Keep going to unlock the Diamond Bonus.</p>
         </div>
         <div className="flex -space-x-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-16 h-16 rounded-full border-4 border-emerald-600 bg-emerald-500 flex items-center justify-center font-black text-xl shadow-lg">🏆</div>
            ))}
            <div className="w-16 h-16 rounded-full border-4 border-emerald-600 bg-white flex items-center justify-center font-black text-xs text-emerald-600 shadow-lg">+12</div>
         </div>
      </div>
    </div>
  );
};

export default CampaignsPage;
