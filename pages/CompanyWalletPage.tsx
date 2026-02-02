
import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight, 
  History, 
  Building2, 
  ShieldCheck, 
  XCircle, 
  CheckCircle2, 
  ChevronRight, 
  AlertCircle,
  Briefcase,
  Lock,
  CreditCard
} from 'lucide-react';

interface CompanyWalletPageProps {
  onViewHistory: () => void;
}

const CompanyWalletPage: React.FC<CompanyWalletPageProps> = ({ onViewHistory }) => {
  const [modal, setModal] = useState<'WITHDRAW' | 'VERIFY' | 'GATEWAY' | null>(null);
  const [isVerified, setIsVerified] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState<'IDLE' | 'PROCESSING' | 'SUCCESS'>('IDLE');

  const AVAILABLE_BALANCE = 4250000;

  const transactions = [
    { id: 1, type: 'Payout', amount: -250000, date: 'Oct 20, 2024', status: 'Completed', detail: 'React Dashboard Challenge (Alex J.)' },
    { id: 2, type: 'Deposit', amount: 2500000, date: 'Oct 18, 2024', status: 'Completed', detail: 'Quarterly Hiring Budget' },
    { id: 3, type: 'Payout', amount: -450000, date: 'Oct 15, 2024', status: 'Processing', detail: 'Rust Systems Task (Sarah C.)' },
  ];

  const ModalWrapper: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setModal(null)}></div>
      <div className={`bg-[#111] border border-white/10 rounded-[40px] w-full max-w-md p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl`}>
        <button onClick={() => setModal(null)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
          <XCircle className="w-6 h-6" />
        </button>
        <h3 className="text-2xl font-black text-white mb-8">{title}</h3>
        {children}
      </div>
    </div>
  );

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const startPayment = () => {
    setPaymentStatus('PROCESSING');
    setTimeout(() => setPaymentStatus('SUCCESS'), 2500);
  };

  return (
    <div className="space-y-8 md:space-y-10 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-black text-white">Treasury <span className="text-emerald-500">Management</span></h1>
        <p className="text-gray-500">Manage hiring budgets and talent payouts in Naira.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#111] border border-white/5 p-8 sm:p-12 rounded-[48px] relative overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl">
                  <Wallet className="w-6 h-6 text-emerald-500" />
                </div>
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Available Balance (NGN)</span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-black text-white mb-12">
                {formatNaira(AVAILABLE_BALANCE)}<span className="text-emerald-500 text-2xl">.00</span>
              </h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => setModal('GATEWAY')} className="flex-1 bg-emerald-500 text-black px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10">
                  <ArrowUpRight className="w-4 h-4" /> Deposit Funds
                </button>
                <button onClick={() => setModal('WITHDRAW')} className="flex-1 bg-white/5 border border-white/10 text-white px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
                  <ArrowDownRight className="w-4 h-4" /> Withdraw
                </button>
              </div>
            </div>
          </div>

          <section>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-white flex items-center gap-3">
                <History className="w-5 h-5 text-emerald-500" /> Recent Activity
              </h3>
              <button 
                onClick={onViewHistory}
                className="text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:text-emerald-400 transition-colors bg-emerald-500/10 px-4 py-2 rounded-full"
              >
                View Payment History
              </button>
            </div>
            <div className="space-y-3">
              {transactions.map((t) => (
                <div key={t.id} className="bg-[#111] border border-white/5 p-6 rounded-3xl flex items-center justify-between group hover:border-white/20 transition-all">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${t.amount > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-white/5 text-gray-400'}`}>
                      {t.amount > 0 ? <ArrowUpRight className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{t.detail}</p>
                      <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-medium">
                        {t.date} • <span className={t.status === 'Processing' ? 'text-amber-500' : 'text-emerald-500'}>{t.status}</span>
                      </p>
                    </div>
                  </div>
                  <p className={`font-black text-sm sm:text-lg ${t.amount > 0 ? 'text-emerald-500' : 'text-white'}`}>
                    {t.amount > 0 ? '+' : ''}{formatNaira(Math.abs(t.amount))}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] hover:border-emerald-500/20 transition-all">
            <h3 className="text-lg font-black mb-8 flex items-center gap-3 text-white">
              <Building2 className="w-5 h-5 text-emerald-500" /> Settlement Bank
            </h3>
            {isVerified ? (
              <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-3xl mb-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest mb-1">Recipient Account</p>
                    <p className="text-white font-black tracking-widest text-sm">0123****89</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Zenith Bank PLC</p>
              </div>
            ) : (
              <div className="p-8 border border-dashed border-white/10 rounded-3xl mb-8 text-center">
                <p className="text-xs text-gray-600 font-bold uppercase tracking-widest">No Bank Linked</p>
              </div>
            )}
            <button onClick={() => setModal('VERIFY')} className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all">
               {isVerified ? 'Change Settlement Bank' : 'Nigerian Bank Verification'}
            </button>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/10 p-8 rounded-[40px]">
             <ShieldCheck className="w-10 h-10 text-emerald-500 mb-6" />
             <h3 className="text-lg font-black mb-3 text-white">Corporate Vault</h3>
             <p className="text-gray-500 text-xs leading-relaxed mb-6">Settlement bank verified for secure withdrawals. All transactions are regulated by CBN protocols.</p>
             <button className="text-emerald-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:underline">
               Security Audit <ChevronRight className="w-3 h-3" />
             </button>
          </div>
        </aside>
      </div>

      {/* Payment Gateway Mock */}
      {modal === 'GATEWAY' && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => { if(paymentStatus !== 'PROCESSING') setModal(null); setPaymentStatus('IDLE'); }}></div>
          <div className="bg-white rounded-[40px] w-full max-w-md overflow-hidden relative animate-in zoom-in-95 duration-200">
            {paymentStatus === 'IDLE' && (
              <div className="p-8 sm:p-12 space-y-8">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-black">
                    <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
                      <Lock className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-black tracking-tighter text-xl uppercase">Secure<span className="text-gray-400">Pay</span></span>
                  </div>
                  <XCircle className="w-6 h-6 text-gray-300 cursor-pointer" onClick={() => setModal(null)} />
                </div>

                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black uppercase mb-1">Total to Pay</p>
                    <p className="text-3xl font-black text-black">₦500,000.00</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Card Number</label>
                      <div className="relative">
                        <input type="text" placeholder="5399 **** **** ****" className="w-full bg-gray-50 border border-gray-100 rounded-xl p-4 text-black text-sm outline-none focus:border-blue-500" />
                        <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={startPayment}
                    className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20"
                  >
                    Pay ₦500,000
                  </button>
                </div>
              </div>
            )}

            {paymentStatus === 'PROCESSING' && (
              <div className="p-20 text-center space-y-6">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-black font-black uppercase tracking-widest text-xs">Authenticating...</p>
              </div>
            )}

            {paymentStatus === 'SUCCESS' && (
              <div className="p-12 text-center space-y-8 animate-in zoom-in-95">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-black text-center">Deposit Successful</h3>
                  <p className="text-gray-500 text-sm mt-2 text-center">Your hiring budget has been updated.</p>
                </div>
                <button 
                  onClick={() => { setModal(null); setPaymentStatus('IDLE'); }}
                  className="w-full bg-black text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Withdrawal Modal */}
      {modal === 'WITHDRAW' && (
        <ModalWrapper title="Withdraw Funds">
          <div className="space-y-6">
            <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-3xl flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                 <p className="text-[10px] text-amber-200/80 leading-relaxed font-black uppercase">Min Withdrawal: ₦10,000</p>
                 <p className="text-[9px] text-amber-500/60 leading-relaxed font-bold uppercase">Settles to verified Zenith Bank account</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Amount</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 font-black">₦</span>
                <input 
                  type="number" 
                  min="10000"
                  placeholder="10,000" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-10 pr-6 text-white text-xl font-black focus:border-emerald-500/50 outline-none" 
                />
              </div>
              <div className="flex justify-between mt-3 px-1">
                <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Available Balance</span>
                <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">{formatNaira(AVAILABLE_BALANCE)}</span>
              </div>
            </div>
            <button className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-widest text-xs">Confirm Withdrawal</button>
          </div>
        </ModalWrapper>
      )}

      {/* Verification Modal */}
      {modal === 'VERIFY' && (
        <ModalWrapper title="Bank Verification">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Select Bank</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-xs text-white outline-none focus:border-emerald-500/50 appearance-none">
                  <option>Zenith Bank</option>
                  <option>GTBank</option>
                  <option>Access Bank</option>
                  <option>Kuda Bank</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Account Number</label>
                <input type="text" placeholder="0123456789" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-xs text-white outline-none focus:border-emerald-500/50" />
              </div>
            </div>
            <button onClick={() => { setIsVerified(true); setModal(null); }} className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-xs">Verify & Connect</button>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
};

export default CompanyWalletPage;
