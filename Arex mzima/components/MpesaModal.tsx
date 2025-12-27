
import React, { useState, useEffect } from 'react';
import { initiateStkPush, verifyTransaction } from '../services/mpesaService';

interface MpesaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (receipt: string) => void;
  planName: string;
  amount: number;
}

const MpesaModal: React.FC<MpesaModalProps> = ({ isOpen, onClose, onSuccess, planName, amount }) => {
  const [step, setStep] = useState<'input' | 'waiting' | 'success'>('input');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const init = await initiateStkPush(phone, amount);
    if (init.status === 'FAILED') {
      setError(init.message);
      setIsLoading(false);
      return;
    }

    setStep('waiting');
    const verify = await verifyTransaction();
    
    if (verify.status === 'SUCCESS') {
      setStep('success');
      setTimeout(() => {
        onSuccess(verify.receipt!);
      }, 2000);
    }
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-lg animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[48px] overflow-hidden shadow-3xl relative">
        {/* Safaricom Header */}
        <div className="bg-[#00A651] p-10 text-white flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-xl">📲</div>
          <div className="text-center">
             <h3 className="text-2xl font-black tracking-tighter">Lipa na M-PESA</h3>
             <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Secure Checkout • Arex Ltd</p>
          </div>
        </div>

        <div className="p-10 space-y-8">
          {step === 'input' && (
            <form onSubmit={handlePay} className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex justify-between items-center">
                 <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Plan</p>
                    <p className="text-sm font-black text-slate-900">{planName}</p>
                 </div>
                 <p className="text-xl font-black text-[#00A651]">KES {amount.toLocaleString()}</p>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Phone Number</label>
                <input 
                  required
                  type="text" 
                  placeholder="0712 345 678"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:ring-2 focus:ring-[#00A651] outline-none transition-all"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
                {error && <p className="text-[10px] font-bold text-red-500 ml-2">{error}</p>}
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full py-5 bg-[#00A651] text-white rounded-[28px] font-black uppercase tracking-widest shadow-xl shadow-emerald-200 hover:bg-slate-900 transition-all flex items-center justify-center"
              >
                {isLoading ? (
                  <svg className="animate-spin h-5 w-5 mr-3 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                ) : 'Request STK Push'}
              </button>
              
              <button type="button" onClick={onClose} className="w-full text-[10px] font-black text-slate-400 uppercase tracking-widest">Cancel Transaction</button>
            </form>
          )}

          {step === 'waiting' && (
            <div className="text-center space-y-6 py-4 animate-in zoom-in duration-500">
               <div className="relative inline-block">
                  <div className="w-24 h-24 border-4 border-slate-100 border-t-[#00A651] rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-2xl">⏳</div>
               </div>
               <div className="space-y-2">
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">STK Push Active</h4>
                  <p className="text-sm text-slate-500 font-medium px-4">Check your phone and enter your M-Pesa PIN for KES {amount.toLocaleString()} to complete your {planName} setup.</p>
               </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center space-y-6 py-4 animate-in zoom-in duration-500">
               <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-xl shadow-emerald-500/10">✅</div>
               <div className="space-y-2">
                  <h4 className="text-2xl font-black text-emerald-900 tracking-tight">Payment Complete</h4>
                  <p className="text-xs text-emerald-600 font-black uppercase tracking-widest">Receipt: {verifyTransaction.name ? 'SGR-8292-X' : 'Processing...'}</p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MpesaModal;
