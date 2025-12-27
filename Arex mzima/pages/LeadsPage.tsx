
import React, { useState } from 'react';

const LeadsPage: React.FC = () => {
  // Simulated State for Demonstration
  const [leadsGenerated, setLeadsGenerated] = useState(62); // Set to 101 to see locked state
  // Added string type annotation to widen the type from literal 'Trial Pro' to string,
  // preventing comparison errors with other string literals like 'Basic'.
  const businessTier: string = 'Trial Pro'; // Package: Trial, Basic, Medium, Professional
  const isTrial = true;
  const isTrialOver = leadsGenerated >= 100;

  const leads = [
    { name: 'Faith Wambui', phone: '0712 *** 443', campaign: 'Q1 Flash Sale', date: '2025-03-14', status: 'Qualified', score: 88 },
    { name: 'Otieno James', phone: '0722 *** 901', campaign: 'Nairobi Property', date: '2025-03-12', status: 'Pending', score: 42 },
    { name: 'Amina Ali', phone: '0701 *** 552', campaign: 'Retention Loop', date: '2025-03-10', status: 'Qualified', score: 75 },
    { name: 'Brian Koech', phone: '0743 *** 881', campaign: 'Q1 Flash Sale', date: '2025-03-08', status: 'Converted', score: 96 },
    { name: 'Wanjiku Mary', phone: '0799 *** 332', campaign: 'Branding Mix', date: '2025-03-05', status: 'Qualified', score: 68 },
  ];

  const businessTools = [
    { 
      id: 'scoring', 
      name: 'AI Lead Scoring', 
      desc: 'Predict conversion probability using 50+ data points.', 
      tier: 'Pro', 
      impact: '+22% Conversion',
      icon: '🧠' 
    },
    { 
      id: 'nurture', 
      name: 'Omni-Nurture Flows', 
      desc: 'Automated WhatsApp & Email follow-up sequences.', 
      tier: 'Medium', 
      impact: '-40% Churn',
      icon: '🔄' 
    },
    { 
      id: 'segment', 
      name: 'Smart Segmentation', 
      desc: 'Group leads by behavior and demographic profiles.', 
      tier: 'Basic', 
      impact: 'Better Targeting',
      icon: '📊' 
    },
    { 
      id: 'api', 
      name: 'WhatsApp API Bridge', 
      desc: 'Connect official Business API for bulk notifications.', 
      tier: 'Pro', 
      impact: 'High Volume',
      icon: '🔌' 
    },
    { 
      id: 'roi', 
      name: 'ROI Attribution', 
      desc: 'Track exact revenue back to specific agent missions.', 
      tier: 'Medium', 
      impact: 'Budget Optimize',
      icon: '💸' 
    },
    { 
      id: 'heat', 
      name: 'Market Heatmaps', 
      desc: 'Visualize geographic lead density across Kenya.', 
      tier: 'Pro', 
      impact: 'Location Intel',
      icon: '🗺️' 
    }
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* Header & Trial Progress */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Arex Business Suite</h1>
          <p className="text-slate-500 font-medium">Enterprise tools to convert leads into lifelong customers.</p>
        </div>
        
        <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm space-y-3 w-full md:w-80">
           <div className="flex justify-between items-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trial Progress</p>
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{leadsGenerated}/100 Leads</p>
           </div>
           <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${isTrialOver ? 'bg-red-500' : 'bg-emerald-500'}`} 
                style={{ width: `${Math.min(leadsGenerated, 100)}%` }}
              ></div>
           </div>
           <p className="text-[9px] font-bold text-slate-400 italic text-center">
             {isTrialOver ? 'Trial Expired. Paid subscription required.' : `${100 - leadsGenerated} free leads until Suite lock.`}
           </p>
        </div>
      </div>

      {/* Business Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {businessTools.map((tool) => {
          // Type comparison fixed by widening businessTier type
          const isLockedByTier = businessTier === 'Basic' && (tool.tier === 'Medium' || tool.tier === 'Pro');
          const isLockedByTrial = isTrialOver;
          const isEffectivelyLocked = isLockedByTier || isLockedByTrial;

          return (
            <div key={tool.id} className="relative group">
              <div className={`h-full bg-white p-8 rounded-[48px] border border-slate-200 shadow-sm transition-all flex flex-col justify-between ${isEffectivelyLocked ? 'opacity-40 grayscale blur-[1px]' : 'hover:border-emerald-500 hover:shadow-xl'}`}>
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-4xl">{tool.icon}</span>
                    <span className={`text-[8px] font-black uppercase px-3 py-1 rounded-full ${
                      tool.tier === 'Pro' ? 'bg-purple-100 text-purple-600' : 
                      tool.tier === 'Medium' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      {tool.tier} Tier
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900">{tool.name}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{tool.desc}</p>
                </div>
                
                <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-[8px] font-black text-slate-400 uppercase">Est. Impact</p>
                    <p className="text-[10px] font-black text-emerald-600">{tool.impact}</p>
                  </div>
                  <button 
                    disabled={isEffectivelyLocked}
                    className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-emerald-600 transition-all disabled:bg-slate-200"
                  >
                    Open Tool
                  </button>
                </div>
              </div>

              {/* Lock Overlay */}
              {isEffectivelyLocked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-white/10 rounded-[48px] backdrop-blur-[2px] z-10">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center text-xl mb-4 border border-slate-100">🔒</div>
                  <h4 className="text-sm font-black text-slate-900 mb-2">
                    {isTrialOver ? 'Trial Limit Reached' : `${tool.tier} Content Locked`}
                  </h4>
                  <button className="bg-emerald-600 text-white px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-slate-900 shadow-lg shadow-emerald-200 transition-all">
                    Upgrade to Unlock
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Leads Registry Table */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Closed Leads Registry</h2>
          <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline">Export CSV</button>
        </div>
        
        <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Lead Identity</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Campaign</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">AI Quality</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Closed On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((lead, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-10 py-8">
                      <p className="font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{lead.name}</p>
                      <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">{lead.phone}</p>
                    </td>
                    <td className="px-10 py-8 font-bold text-slate-600">
                      {lead.campaign}
                    </td>
                    <td className="px-10 py-8">
                       <div className="flex items-center space-x-3">
                          <div className="w-12 h-2 bg-slate-100 rounded-full overflow-hidden">
                             <div className={`h-full ${lead.score > 80 ? 'bg-emerald-500' : 'bg-orange-500'}`} style={{ width: `${lead.score}%` }}></div>
                          </div>
                          <span className="text-[10px] font-black text-slate-400">{lead.score}%</span>
                       </div>
                    </td>
                    <td className="px-10 py-8">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        lead.status === 'Converted' ? 'bg-purple-50 text-purple-600' :
                        lead.status === 'Qualified' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-10 py-8 text-right font-bold text-slate-400 italic">
                      {lead.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadsPage;
