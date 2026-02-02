
import React, { useState } from 'react';
import { ArrowLeft, ShieldAlert, CheckCircle2, Loader2, Mail } from 'lucide-react';

interface ForgotPasswordPageProps {
  onBack: () => void;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4 sm:px-6 py-20 animate-in fade-in duration-500">
      <div className="w-full max-w-md bg-[#111] border border-white/5 p-8 sm:p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 text-xs font-black uppercase tracking-widest group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Login
        </button>

        {!isSent ? (
          <div className="space-y-8 animate-in slide-in-from-bottom-4">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-emerald-500/20 shadow-xl">
                <ShieldAlert className="w-8 h-8 text-emerald-500" />
              </div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Reset Password</h2>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Enter your email to receive recovery instructions.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Account Email</label>
                <div className="relative">
                   <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                   <input 
                    required 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@next-hire.com" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-sm text-white focus:border-emerald-500/50 outline-none font-bold" 
                  />
                </div>
              </div>
              <button 
                disabled={isLoading || !email} 
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl transition-all flex items-center justify-center ${
                  email ? 'bg-emerald-500 text-black hover:bg-emerald-400' : 'bg-white/5 text-gray-700 cursor-not-allowed'
                }`}
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Recovery Key'}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center space-y-8 animate-in zoom-in-95">
             <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
             </div>
             <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Transmission Sent</h3>
                <p className="text-gray-500 text-sm mt-3 leading-relaxed font-medium uppercase tracking-tight">Please check your inbox at <b>{email}</b> for recovery directives.</p>
             </div>
             <button onClick={onBack} className="w-full bg-white/5 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-white/10 transition-colors">Return to Console</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
