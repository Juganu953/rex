
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', leads: 4 },
  { name: 'Tue', leads: 7 },
  { name: 'Wed', leads: 5 },
  { name: 'Thu', leads: 12 },
  { name: 'Fri', leads: 9 },
  { name: 'Sat', leads: 15 },
  { name: 'Sun', leads: 22 },
];

const DashboardHome: React.FC = () => {
  const points = 1250;
  const targetPoints = 2000;
  const progress = (points / targetPoints) * 100;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Welcome back, Agent! 👋</h1>
          <p className="text-slate-500 font-medium">You're making a huge impact today. Let's keep the momentum going.</p>
        </div>
        <div className="flex items-center space-x-3 px-6 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-3 h-3 bg-[#00A651] rounded-full animate-pulse"></div>
          <span className="text-xs font-black uppercase tracking-widest text-[#00A651]">Silver Tier Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Leads', value: '1,242', icon: '🎯', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
          { label: 'Points Earned', value: '3,840', icon: '⭐', color: 'bg-yellow-50 text-yellow-600 border-yellow-100' },
          { label: 'Total Earnings', value: 'KES 24,500', icon: '💰', color: 'bg-blue-50 text-blue-600 border-blue-100' },
          { label: 'Pending Payout', value: 'KES 850', icon: '⏳', color: 'bg-orange-50 text-orange-600 border-orange-100' }
        ].map((stat, i) => (
          <div key={i} className={`p-8 rounded-[40px] border flex flex-col justify-between h-44 group hover:shadow-xl transition-all ${stat.color}`}>
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{stat.label}</span>
              <span className="text-2xl group-hover:scale-125 transition-transform">{stat.icon}</span>
            </div>
            <p className="text-3xl font-black tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-slate-200 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-slate-900">Campaign Performance</h3>
            <span className="text-xs font-black text-[#00A651] uppercase tracking-widest bg-emerald-50 px-4 py-2 rounded-full">Last 7 Days</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00A651" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00A651" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  itemStyle={{color: '#00A651', fontWeight: 800}}
                />
                <Area type="monotone" dataKey="leads" stroke="#00A651" strokeWidth={4} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 p-10 rounded-[48px] text-white space-y-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 -mr-16 -mt-16 w-40 h-40 bg-[#00A651]/20 rounded-full blur-3xl"></div>
             <div className="space-y-2 relative z-10">
               <h3 className="text-xl font-black">Next Milestone</h3>
               <p className="text-slate-400 text-sm font-medium">Just <span className="text-white font-black">{targetPoints - points} points</span> more to unlock Gold Tier benefits!</p>
             </div>
             <div className="space-y-3 relative z-10">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span>Silver</span>
                  <span className="text-[#00A651]">Gold (2,000 pts)</span>
                </div>
                <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#00A651] transition-all duration-1000 ease-out" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
             </div>
             <div className="bg-white/5 p-6 rounded-3xl border border-white/5 relative z-10">
                <p className="text-[10px] font-black text-[#00A651] uppercase tracking-widest mb-2">Benefit Unlocked</p>
                <p className="text-sm font-bold">5% extra on every M-Pesa withdrawal</p>
             </div>
          </div>

          <div className="bg-white p-10 rounded-[48px] border border-slate-200 space-y-6">
            <h3 className="text-xl font-black text-slate-900">Recent Activity</h3>
            <div className="space-y-6">
              {[
                { label: 'Qualified Lead', meta: 'Amina W. • KES 50', time: '2m ago', icon: '✅' },
                { label: 'Reward Issued', meta: '100 KSh Airtime', time: '1h ago', icon: '🎁' },
                { label: 'Tier Up!', meta: 'Reached Silver status', time: 'Yesterday', icon: '🏆' }
              ].map((act, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-lg">{act.icon}</div>
                  <div className="flex-1">
                    <p className="text-sm font-black text-slate-900">{act.label}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{act.meta}</p>
                  </div>
                  <span className="text-[10px] font-black text-slate-300 uppercase">{act.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
