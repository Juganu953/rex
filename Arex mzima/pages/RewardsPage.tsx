
import React, { useState } from 'react';
import { initiateStkPush, verifyTransaction } from '../services/mpesaService';

const RewardsPage: React.FC = () => {
  const [balance, setBalance] = useState(2450);
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [payoutStep, setPayoutStep] = useState<'idle' | 'stk' | 'success'>('idle');
  const [receipt, setReceipt] = useState('');

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(withdrawalAmount);
    if (amt < 50) return alert('Minimum withdrawal is KES 50');
    
    setPayoutStep('stk');
    
    // Simulate STK Push for Payout (B2C flow simulation)
    const init = await initiateStkPush('0712345678', amt);
    if (init.status === 'PENDING') {
      const verify = await verifyTransaction();
      if (verify.status === 'SUCCESS') {
        setReceipt(verify.receipt!);
        setPayoutStep('success');
        setBalance(prev => prev - amt);
        setWithdrawalAmount('');
      }
    }
  };

  const benefits = [
    { tier: 'Bronze', points: '0-500', rate: 'KES 5 per lead', unlock: 'None' },
    { tier: 'Silver', points: '501-2000', rate: 'KES 10 per lead', unlock: '100 KSh Airtime bonus', active: true },
    { tier: 'Gold', points: '2001+', rate: 'KES 15 per lead', unlock: 'M-Pesa Multiplier + Dedicated Support' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-slate-900 p-12 rounded-[56px] text-white text-center space-y-6 shadow-3xl shadow-slate-200 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-[#00A651]/20 to-transparent pointer-events-none"></div>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Current Balance</p>
             <h3 className="text-6xl font-black tracking-tighter">KES {balance}</h3>
             <div className="pt-4">
                <span className="px-6 py-2 bg-[#00A651] text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-[#00A651]/20">Verified Agent Account</span>
             </div>
          </div>

          <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm space-y-8">
            <h3 className="text-xl font-black text-slate-900">Request Withdrawal</h3>
            
            {payoutStep === 'idle' && (
              <form onSubmit={handleWithdraw} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">M-Pesa Number</label>
                  <div className="px-6 py-4 bg-slate-50 rounded-2xl font-bold text-slate-500 border border-slate-100">
                      +254 712 *** 678
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Amount (KES)</label>
                  <input 
                    required
                    type="number" 
                    placeholder="Min. 50"
                    min="50"
                    max={balance}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none font-bold text-slate-900 focus:ring-2 focus:ring-[#00A651] outline-none transition-all"
                    value={withdrawalAmount}
                    onChange={e => setWithdrawalAmount(e.target.value)}
                  />
                </div>
                <button 
                  type="submit"
                  disabled={Number(withdrawalAmount) < 50}
                  className="w-full py-5 bg-[#00A651] text-white rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all disabled:opacity-50"
                >
                  Send to M-Pesa
                </button>
              </form>
            )}

            {payoutStep === 'stk' && (
              <div className="text-center space-y-6 py-8">
                 <div className="relative inline-block">
                    <div className="w-16 h-16 border-4 border-slate-100 border-t-[#00A651] rounded-full animate-spin mx-auto"></div>
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-lg font-black text-slate-900">Processing Payout</h4>
                    <p className="text-xs text-slate-400 font-bold leading-relaxed px-4">Establishing secure tunnel to Safaricom Daraja API...</p>
                 </div>
              </div>
            )}

            {payoutStep === 'success' && (
              <div className="text-center space-y-6 py-8 animate-in zoom-in duration-500">
                 <div className="w-16 h-16 bg-emerald-50 text-[#00A651] rounded-full flex items-center justify-center text-2xl mx-auto border-2 border-[#00A651]/10">✅</div>
                 <div className="space-y-2">
                    <h4 className="text-lg font-black text-slate-900">Success!</h4>
                    <p className="text-xs text-slate-500 font-medium">KSh {balance} will hit your phone shortly.</p>
                    <p className="text-[10px] font-black text-[#00A651] uppercase tracking-widest pt-2">Ref: {receipt}</p>
                 </div>
                 <button onClick={() => setPayoutStep('idle')} className="text-[10px] font-black text-slate-400 uppercase tracking-widest underline">Done</button>
              </div>
            )}
            
            <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Withdrawals take 1-2 hours to process.</p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-black text-slate-900 mb-8">Tier Benefits</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {benefits.map((b, i) => (
                  <div key={i} className={`p-8 rounded-[32px] border transition-all ${b.active ? 'border-[#00A651] bg-emerald-50 ring-4 ring-[#00A651]/10' : 'border-slate-100 grayscale opacity-60'}`}>
                    <p className={`text-[10px] font-black uppercase tracking-widest mb-4 ${b.active ? 'text-[#00A651]' : 'text-slate-400'}`}>{b.tier} Tier</p>
                    <p className="text-2xl font-black text-slate-900 mb-2">{b.rate}</p>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{b.unlock}</p>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-hidden">
             <div className="p-10 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-2xl font-black text-slate-900">Transaction History</h3>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last 3 Months</span>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Reference</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Amount</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                      <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Date</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {[
                      { ref: receipt || 'TX-9204-AQ', amount: `KES ${withdrawalAmount || '4,500'}`, status: 'Completed', date: 'Just Now' },
                      { ref: 'TX-8812-PL', amount: 'KES 1,200', status: 'Completed', date: 'Feb 28, 2025' },
                      { ref: 'TX-7204-BB', amount: 'KES 5,000', status: 'Completed', date: 'Feb 15, 2025' },
                      { ref: 'TX-6112-XC', amount: 'KES 850', status: 'Completed', date: 'Jan 30, 2025' }
                    ].map((tx, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-10 py-8 font-bold text-slate-400">{tx.ref}</td>
                        <td className="px-10 py-8 font-black text-slate-900">{tx.amount}</td>
                        <td className="px-10 py-8">
                           <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">Processed</span>
                        </td>
                        <td className="px-10 py-8 text-right font-bold text-slate-500">{tx.date}</td>
                      </tr>
                    ))}
                 </tbody>
               </table>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;
