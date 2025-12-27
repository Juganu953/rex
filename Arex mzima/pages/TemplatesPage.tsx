
import React, { useState } from 'react';

const TemplatesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'email'>('whatsapp');
  const [search, setSearch] = useState('');

  const templates = [
    { id: 1, title: 'Welcome Greeting', category: 'Retention', type: 'whatsapp', text: "Mambo {{name}}! 👋 Welcome to our community. We're excited to have you on board. Check out our latest deals here: {{link}}" },
    { id: 2, title: 'Flash Sale Reminder', category: 'Sales', type: 'whatsapp', text: "Habari! ⚡ Exclusive for you: 20% OFF everything for the next 4 hours only. Use code AREX20 at checkout: {{link}}" },
    { id: 3, title: 'Subscription Update', category: 'Admin', type: 'email', text: "Dear {{name}}, your subscription to Arex Plus has been successfully updated. Thank you for staying with us!" },
    { id: 4, title: 'Abandoned Cart', category: 'Recovery', type: 'whatsapp', text: "Vipi {{name}}? Your items miss you! 🛒 We've kept them safe in your cart. Finish your order here: {{link}}" },
    { id: 5, title: 'Quarterly Newsletter', category: 'Branding', type: 'email', text: "Greetings! Discover how Kenyan businesses are scaling their outreach with our new RCS integration..." },
  ];

  const filtered = templates.filter(t => t.type === activeTab && t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Template Library</h1>
          <p className="text-slate-500 font-medium">Professional messages optimized for Kenyan customers.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
           <div className="relative w-full sm:w-64">
              <input 
                type="text" 
                placeholder="Search templates..." 
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border border-slate-200 font-bold text-sm outline-none focus:ring-2 focus:ring-[#00A651] transition-all"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
           </div>
           <div className="flex bg-white p-1.5 rounded-[20px] border border-slate-200 shadow-sm w-full sm:w-auto">
             <button 
                onClick={() => setActiveTab('whatsapp')}
                className={`flex-1 sm:flex-none px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'whatsapp' ? 'bg-[#00A651] text-white shadow-lg shadow-[#00A651]/20' : 'text-slate-400 hover:text-slate-600'}`}
             >
               WhatsApp
             </button>
             <button 
                onClick={() => setActiveTab('email')}
                className={`flex-1 sm:flex-none px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'email' ? 'bg-[#00A651] text-white shadow-lg shadow-[#00A651]/20' : 'text-slate-400 hover:text-slate-600'}`}
             >
               Email
             </button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(t => (
          <div key={t.id} className="bg-white p-8 rounded-[48px] border border-slate-200 shadow-sm hover:border-[#00A651] transition-all group flex flex-col justify-between h-[420px]">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="px-4 py-1.5 bg-slate-50 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest">{t.category}</span>
                <span className="text-xl">{t.type === 'whatsapp' ? '📱' : '✉️'}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900">{t.title}</h3>
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <p className="text-sm text-slate-600 italic leading-relaxed">"{t.text}"</p>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Optimized Copy</span>
              <button 
                onClick={() => alert('Message copied to your clipboard!')}
                className="px-6 py-3 bg-[#00A651] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-[#00A651]/10"
              >
                Use Template
              </button>
            </div>
          </div>
        ))}
        
        {filtered.length === 0 && (
          <div className="lg:col-span-3 py-20 text-center space-y-4">
             <div className="text-4xl">🔎</div>
             <p className="text-slate-500 font-black uppercase tracking-widest">No templates found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplatesPage;
