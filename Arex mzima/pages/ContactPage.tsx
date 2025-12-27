
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-50 min-h-screen animate-in fade-in duration-700">
       <div className="max-w-5xl mx-auto bg-white p-12 md:p-20 rounded-[64px] border border-slate-200 shadow-2xl flex flex-col md:flex-row gap-16">
          <div className="flex-1 space-y-8">
             <span className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.4em]">Get in Touch</span>
             <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 leading-none">Ready to start <br /> growing?</h2>
             <p className="text-slate-500 font-medium text-lg leading-relaxed">
                Our team is available for live demos and strategic consultations. Let's build your referral engine today.
             </p>
             <div className="space-y-4 pt-4">
                <div className="flex items-center space-x-4">
                   <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-xl">📧</div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Us</p>
                      <p className="font-bold text-slate-900">support@arex.ke</p>
                   </div>
                </div>
                <div className="flex items-center space-x-4">
                   <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-xl">📞</div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Call HQ</p>
                      <p className="font-bold text-slate-900">+254 700 000 000</p>
                   </div>
                </div>
                <div className="flex items-center space-x-4">
                   <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-xl">📍</div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visit Us</p>
                      <p className="font-bold text-slate-900">Nairobi West, HQ Plaza</p>
                   </div>
                </div>
             </div>
          </div>
          <div className="flex-1 bg-slate-50 p-10 rounded-[48px] space-y-6">
             <h4 className="text-xl font-black text-slate-900">Send a Message</h4>
             <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent! Our team will respond shortly.'); }}>
                <div className="space-y-2">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                   <input required type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm transition-all" />
                </div>
                <div className="space-y-2">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Business Email</label>
                   <input required type="email" placeholder="john@business.com" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm transition-all" />
                </div>
                <div className="space-y-2">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
                   <textarea required placeholder="How can we help your business grow?" rows={4} className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm transition-all resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-[#00A651] text-white rounded-[24px] font-black uppercase tracking-widest shadow-xl hover:bg-slate-900 transition-all">Submit Request</button>
             </form>
          </div>
       </div>
    </section>
  );
};

export default ContactPage;
