
import React from 'react';

const ProfilePage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <div className="bg-white p-12 rounded-[64px] border border-slate-200 shadow-sm space-y-12">
        <div className="text-center space-y-4">
           <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-3xl font-black text-slate-400 mx-auto border-4 border-white shadow-xl relative">
              J
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#00A651] rounded-full border-4 border-white flex items-center justify-center">
                 <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
              </div>
           </div>
           <h2 className="text-3xl font-black text-slate-900">Juma Bakari</h2>
           <p className="text-slate-500 font-medium uppercase tracking-widest text-[10px]">Verified Arex Agent • Since Feb 2025</p>
        </div>

        <div className="space-y-6">
           <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                <input readOnly value="Juma Bakari" className="w-full px-6 py-4 rounded-2xl bg-slate-50 text-slate-500 font-bold border-none outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">M-Pesa ID</label>
                <input readOnly value="+254 712 345 678" className="w-full px-6 py-4 rounded-2xl bg-slate-50 text-slate-500 font-bold border-none outline-none" />
              </div>
           </div>
           <div className="space-y-2">
             <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
             <input readOnly value="juma.bakari@agent.arex.ke" className="w-full px-6 py-4 rounded-2xl bg-slate-50 text-slate-500 font-bold border-none outline-none" />
           </div>
           <div className="pt-6 border-t border-slate-50">
             <button className="w-full py-5 bg-slate-900 text-white rounded-[28px] font-black uppercase tracking-widest text-xs shadow-xl hover:bg-[#00A651] transition-all">
                Update Profile Settings
             </button>
           </div>
        </div>
      </div>

      <div className="bg-emerald-50 p-10 rounded-[56px] border border-emerald-100 flex items-start space-x-6">
         <div className="p-4 bg-white rounded-2xl text-2xl shadow-sm">💡</div>
         <div className="space-y-2">
           <h4 className="text-lg font-black text-slate-900 tracking-tight">Identity Verification</h4>
           <p className="text-sm text-slate-600 font-medium leading-relaxed">Your profile is currently <span className="text-[#00A651] font-black">Fully Verified</span>. This allows you to withdraw up to KES 50,000 per day via M-Pesa. To increase limits, please upload a KRA PIN or National ID.</p>
         </div>
      </div>
    </div>
  );
};

export default ProfilePage;
