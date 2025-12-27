
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';

const referralData = [
  { name: 'Mon', referrers: 120, referees: 45 },
  { name: 'Tue', referrers: 150, referees: 68 },
  { name: 'Wed', referrers: 140, referees: 52 },
  { name: 'Thu', referrers: 210, referees: 110 },
  { name: 'Fri', referrers: 280, referees: 165 },
  { name: 'Sat', referrers: 320, referees: 210 },
  { name: 'Sun', referrers: 450, referees: 380 },
];

const pointsEconomy = [
  { name: 'Redeemed', value: 45000 },
  { name: 'Active', value: 120000 },
  { name: 'Expired', value: 15000 },
];

const COLORS = ['#10b981', '#6366f1', '#f43f5e'];

const InsightsPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-20 animate-in fade-in duration-700">
      {/* Strategic Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Data-Driven Insights & Analytics</h1>
          <p className="text-slate-500 font-medium">Real-time participation tracking and word-of-mouth amplification metrics.</p>
        </div>
        <div className="flex items-center space-x-3 px-6 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
           <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
           <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Live Engine Active</span>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Network Participation', value: '47.2k', desc: 'Active Agents & Promoters', icon: '🌍', color: 'bg-indigo-50 text-indigo-600' },
          { label: 'Referral Velocity', value: '+18.4%', desc: 'Week-over-week Growth', icon: '🚀', color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Word-of-Mouth Uplift', value: '3.4x', desc: 'Organic Reach Factor', icon: '🗣️', color: 'bg-purple-50 text-purple-600' },
          { label: 'Points Economy', value: '1.2M', desc: 'KSh Value Issued', icon: '🪙', color: 'bg-amber-50 text-amber-600' }
        ].map((stat, i) => (
          <div key={i} className={`p-8 rounded-[40px] border border-slate-100 flex flex-col justify-between h-52 transition-all hover:shadow-xl ${stat.color}`}>
            <div className="flex justify-between items-start">
               <span className="text-[10px] font-black uppercase tracking-widest opacity-70">{stat.label}</span>
               <span className="text-2xl">{stat.icon}</span>
            </div>
            <div>
               <p className="text-4xl font-black tracking-tighter mb-1">{stat.value}</p>
               <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest">{stat.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytics Section */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Referral Funnel */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[56px] border border-slate-200 shadow-sm space-y-8">
          <div className="flex items-center justify-between">
             <h3 className="text-2xl font-black text-slate-900 tracking-tight">Referrer vs. Referee Growth</h3>
             <div className="flex space-x-6">
                <div className="flex items-center space-x-2">
                   <span className="w-3 h-3 bg-indigo-500 rounded-full"></span>
                   <span className="text-[10px] font-black uppercase text-slate-400">Referrers</span>
                </div>
                <div className="flex items-center space-x-2">
                   <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                   <span className="text-[10px] font-black uppercase text-slate-400">Referees</span>
                </div>
             </div>
          </div>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={referralData}>
                  <defs>
                    <linearGradient id="colorRef" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRee" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} />
                  <Area type="monotone" dataKey="referrers" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorRef)" />
                  <Area type="monotone" dataKey="referees" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorRee)" />
               </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Participation Economy */}
        <div className="bg-slate-900 p-10 rounded-[56px] text-white space-y-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="space-y-2 relative z-10">
             <h3 className="text-xl font-black">Points Economy Health</h3>
             <p className="text-slate-400 text-sm font-medium">Real-time issuance and redemption tracking across your network.</p>
          </div>
          <div className="h-64 relative z-10">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                   <Pie
                      data={pointsEconomy}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                   >
                      {pointsEconomy.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                   </Pie>
                   <Tooltip />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="space-y-4 relative z-10">
             {pointsEconomy.map((p, i) => (
                <div key={i} className="flex items-center justify-between border-b border-white/5 pb-2">
                   <div className="flex items-center space-x-3">
                      <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }}></span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{p.name}</span>
                   </div>
                   <span className="text-sm font-black">KES {p.value.toLocaleString()}</span>
                </div>
             ))}
          </div>
        </div>
      </div>

      {/* Viral Growth & Word-of-Mouth Value Props */}
      <div className="grid md:grid-cols-2 gap-8">
         <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-12 rounded-[56px] text-white space-y-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 group-hover:scale-110 transition-transform duration-[2000ms]"></div>
            <div className="relative z-10 space-y-4">
               <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl">🌀</div>
               <h3 className="text-3xl font-black tracking-tight">Viral Growth Loops</h3>
               <p className="text-emerald-50 text-lg font-medium leading-relaxed">
                  By incentivizing both referrers and referees, we trigger a <span className="text-white font-black underline decoration-white/30 underline-offset-8">recursive sharing mechanism</span>. For every 1 paid lead, Arex typically generates 2.4 organic referrals.
               </p>
               <button className="bg-white text-emerald-800 px-8 py-4 rounded-3xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-900 hover:text-white transition-all">Optimize Loop Strategy</button>
            </div>
         </div>

         <div className="bg-white p-12 rounded-[56px] border border-slate-200 shadow-sm space-y-6 relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
               <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm">📢</div>
               <h3 className="text-3xl font-black text-slate-900 tracking-tight">Amplification Analytics</h3>
               <p className="text-slate-500 text-lg font-medium leading-relaxed">
                  Measure the exact ROI of your word-of-mouth marketing. Our dashboard tracks how individual shares translate into <span className="text-indigo-600 font-black">direct revenue growth</span> across your entire sales funnel.
               </p>
               <div className="flex items-center space-x-6 pt-4">
                  <div className="text-center">
                     <p className="text-2xl font-black text-slate-900">92%</p>
                     <p className="text-[8px] font-black uppercase text-slate-400">Advocacy Rate</p>
                  </div>
                  <div className="w-px h-10 bg-slate-100"></div>
                  <div className="text-center">
                     <p className="text-2xl font-black text-slate-900">KES 4.2k</p>
                     <p className="text-[8px] font-black uppercase text-slate-400">Avg. Referral LTV</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Real-time Insights Ticker */}
      <div className="bg-slate-50 border border-slate-100 p-8 rounded-[48px] space-y-6">
         <div className="flex items-center justify-between">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Global Word-of-Mouth Feed</h4>
            <span className="text-[10px] font-black text-emerald-600 uppercase">Updates every 30s</span>
         </div>
         <div className="space-y-4">
            {[
              { user: 'Agent042', action: 'Triggered Viral Loop', impact: '+12 Referees', time: 'Just now' },
              { user: 'Business#724', action: 'Distributed Points', impact: '250k Points Issued', time: '3m ago' },
              { user: 'Agent891', action: 'Redemption Success', impact: 'KES 2.5k Payout', time: '8m ago' },
            ].map((feed, i) => (
               <div key={i} className="bg-white px-8 py-4 rounded-2xl border border-slate-100 flex items-center justify-between animate-in slide-in-from-right duration-500" style={{ animationDelay: `${i*100}ms` }}>
                  <div className="flex items-center space-x-4">
                     <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-black">{feed.user.charAt(0)}</div>
                     <div>
                        <p className="text-sm font-black text-slate-900">{feed.action}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">{feed.user}</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-xs font-black text-emerald-600">{feed.impact}</p>
                     <p className="text-[9px] font-bold text-slate-300 uppercase">{feed.time}</p>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default InsightsPage;
