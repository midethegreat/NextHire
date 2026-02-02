
import React, { useState, useEffect } from 'react';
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
  CreditCard,
  RefreshCw,
  Clock,
  Plus
} from 'lucide-react';

interface WalletPageProps {
  onViewHistory?: () => void;
  onAddFunds: (amount: number) => void;
  balance: number;
  initialModal?: 'TOPUP' | 'WITHDRAW' | 'VERIFY' | 'GATEWAY' | null;
}

const WalletPage: React.FC<WalletPageProps> = ({ onViewHistory, onAddFunds, balance, initialModal = null }) => {
  const [modal, setModal] = useState<'TOPUP' | 'WITHDRAW' | 'VERIFY' | 'GATEWAY' | null>(initialModal);
  const [isVerified, setIsVerified] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState<'IDLE' | 'PROCESSING' | 'SUCCESS'>('IDLE');
  const [depositAmount, setDepositAmount] = useState('50000');
  const [accountName, setAccountName] = useState('');
  const [isFetchingName, setIsFetchingName] = useState(false);

  useEffect(() => {
    if (initialModal) setModal(initialModal);
  }, [initialModal]);

  const transactions = [
    { id: 1, type: 'Reward', amount: 50000, date: 'Nov 20, 2024', status: 'Completed', detail: 'React Dashboard Challenge' },
    { id: 2, type: 'Withdrawal', amount: -20000, date: 'Nov 18, 2024', status: 'Pending', detail: 'Payout to Zenith Bank' },
    { id: 3, type: 'Reward', amount: 120000, date: 'Nov 15, 2024', status: 'Completed', detail: 'Rust Systems Task' },
  ];

  const simulateFetchName = (num: string) => {
    if (num.length === 10) {
      setIsFetchingName(true);
      setTimeout(() => {
        setAccountName('ALEX J. JOHNSON');
        setIsFetchingName(false);
      }, 1500);
    } else {
      setAccountName('');
    }
  };

  const ModalWrapper: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setModal(null)}></div>
      <div className={`bg-[#111] border border-white/10 rounded-[40px] w-full max-w-md p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl`}>
        <button onClick={() => setModal(null)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
          <XCircle className="w-6 h-6" />
        </button>
        <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-tighter">{title}</h3>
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

  const handleDepositConfirm = () => {
    setPaymentStatus('PROCESSING');
    setTimeout(() => {
      onAddFunds(Number(depositAmount));
      setPaymentStatus('SUCCESS');
    }, 2500);
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-lg sm:text-2xl font-black text-white uppercase tracking-tighter">
          <span className="text-emerald-500">Wallet</span>
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111] border border-white/5 p-6 sm:p-12 rounded-[32px] md:rounded-[48px] relative overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-emerald-500/10 rounded-xl">
                  <Wallet className="w-4 h-4 text-emerald-500" />
                </div>
                <span className="text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Verified Earnings (NGN)</span>
              </div>
              <h2 className="text-2xl sm:text-6xl font-black text-white mb-6">
                {formatNaira(balance)}<span className="text-emerald-500 text-sm md:text-2xl">.00</span>
              </h2>
              
              <div className="flex flex-wrap items-center gap-3">
                <button 
                  onClick={() => setModal('GATEWAY')}
                  className="h-10 md:h-14 flex-1 sm:flex-none sm:min-w-[130px] bg-emerald-500 text-black px-4 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-1.5 shadow-xl shadow-emerald-500/10"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Funds
                </button>
                <button 
                  onClick={() => setModal('WITHDRAW')}
                  className="h-10 md:h-14 flex-1 sm:flex-none sm:min-w-[130px] bg-white/5 border border-white/10 text-white px-4 rounded-xl md:rounded-2xl hover:bg-white/10 transition-all group flex items-center justify-center gap-1.5"
                >
                  <ArrowDownRight className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">Withdraw</span>
                </button>
                <button 
                  onClick={onViewHistory}
                  className="h-10 md:h-14 flex-1 sm:flex-none sm:min-w-[130px] bg-white/5 border border-white/10 text-gray-400 px-4 rounded-xl md:rounded-2xl hover:text-emerald-500 hover:border-emerald-500/30 transition-all group flex items-center justify-center gap-1.5"
                >
                  <History className="w-3.5 h-3.5" />
                  <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">History</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-gray-600 mt-8">
                <ShieldCheck className="w-3 h-3 text-emerald-500/50" />
                <span className="text-[8px] font-black uppercase tracking-widest">Locked for clearance</span>
              </div>
            </div>
          </div>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-md md:text-xl font-black text-white flex items-center gap-2 uppercase tracking-tight">
                <Clock className="w-4 h-4 text-emerald-500" /> Recent Ledger
              </h3>
            </div>
            <div className="space-y-2">
              {transactions.map((t) => (
                <div key={t.id} className="bg-[#111] border border-white/5 p-4 rounded-2xl flex items-center justify-between group hover:border-white/20 transition-all shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${t.amount > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-white/5 text-gray-400'}`}>
                      {t.amount > 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-[11px] md:text-sm text-white group-hover:text-emerald-500 transition-colors uppercase tracking-tight truncate max-w-[140px] md:max-w-none">{t.detail}</p>
                      <p className="text-[7px] md:text-[10px] text-gray-500 mt-0.5 uppercase tracking-widest font-black">
                        {t.date} • <span className={t.status === 'Pending' ? 'text-amber-500' : 'text-emerald-500'}>{t.status}</span>
                      </p>
                    </div>
                  </div>
                  <p className={`font-black text-xs md:text-lg whitespace-nowrap ${t.amount > 0 ? 'text-emerald-500' : 'text-white'}`}>
                    {t.amount > 0 ? '+' : ''}{formatNaira(Math.abs(t.amount))}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="bg-[#111] border border-white/5 p-6 rounded-3xl hover:border-emerald-500/20 transition-all shadow-2xl">
            <h3 className="text-md font-black mb-6 flex items-center gap-2 text-white uppercase tracking-tight">
              <Building2 className="w-4 h-4 text-emerald-500" /> Verified Bank
            </h3>
            {isVerified ? (
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl mb-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-[7px] text-emerald-500 font-black uppercase tracking-widest mb-0.5">Clearing Account</p>
                    <p className="text-white font-black tracking-widest text-xs">0123****89</p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-gray-500 text-[8px] font-bold uppercase tracking-widest">Zenith Bank PLC</p>
              </div>
            ) : (
              <div className="p-6 border border-dashed border-white/10 rounded-2xl mb-6 text-center">
                <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">No Bank Linked</p>
              </div>
            )}
            <button onClick={() => setModal('VERIFY')} className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-[8px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all">
               {isVerified ? 'Edit Settlement Details' : 'Verify Nigerian Bank'}
            </button>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/10 p-6 rounded-3xl shadow-2xl">
             <ShieldCheck className="w-8 h-8 text-emerald-500 mb-4" />
             <h3 className="text-md font-black mb-2 text-white uppercase tracking-tight">Secure Settlement</h3>
             <p className="text-gray-500 text-[9px] leading-relaxed mb-4 font-medium uppercase tracking-tight">NextHire Labs uses institutional-grade escrow for verified work.</p>
          </div>
        </aside>
      </div>

      {/* Withdrawal Modal */}
      {modal === 'WITHDRAW' && (
        <ModalWrapper title="Withdraw Funds">
          <div className="space-y-6">
            <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                 <p className="text-[9px] text-amber-200/80 leading-relaxed font-black uppercase">Min Withdrawal: ₦5,000</p>
                 <p className="text-[8px] text-amber-500/60 leading-relaxed font-bold uppercase tracking-tight">Settles to your verified Zenith Bank account</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">Amount to Payout</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-black text-xs">₦</span>
                <input 
                  type="number" 
                  min="5000"
                  placeholder="5,000" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-8 pr-4 text-white text-lg font-black focus:border-emerald-500/50 outline-none" 
                />
              </div>
              <div className="flex justify-between mt-2 px-1">
                <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest">Available Balance</span>
                <span className="text-[8px] text-emerald-500 font-black uppercase tracking-widest">{formatNaira(balance)}</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setPaymentStatus('PROCESSING');
                setTimeout(() => {
                   setModal(null);
                   setPaymentStatus('IDLE');
                }, 2000);
              }}
              className="w-full bg-emerald-500 text-black py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
            >
              Confirm Withdrawal
            </button>
          </div>
        </ModalWrapper>
      )}

      {/* Gateway Modal (Deposit) */}
      {modal === 'GATEWAY' && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => { if(paymentStatus !== 'PROCESSING') setModal(null); setPaymentStatus('IDLE'); }}></div>
          <div className="bg-white rounded-[32px] w-full max-w-md overflow-hidden relative animate-in zoom-in-95 duration-200">
            {paymentStatus === 'IDLE' && (
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-black">
                    <div className="w-7 h-7 bg-black rounded flex items-center justify-center">
                      <Lock className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-black tracking-tighter text-lg uppercase">Secure<span className="text-gray-400">Pay</span></span>
                  </div>
                  <XCircle className="w-5 h-5 text-gray-300 cursor-pointer" onClick={() => setModal(null)} />
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-[8px] text-gray-400 font-black uppercase mb-0.5">Amount</p>
                    <input 
                      type="number" 
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      className="bg-transparent border-none text-xl font-black text-black w-full outline-none" 
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[8px] text-gray-400 font-bold uppercase">Card Number</label>
                      <div className="relative">
                        <input type="text" placeholder="5399 **** **** ****" className="w-full bg-gray-50 border border-gray-100 rounded-lg p-3 text-black text-xs outline-none focus:border-blue-500" />
                        <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={handleDepositConfirm}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20"
                  >
                    Confirm Deposit
                  </button>
                </div>
              </div>
            )}

            {paymentStatus === 'PROCESSING' && (
              <div className="p-16 text-center space-y-4">
                <RefreshCw className="w-10 h-10 text-blue-500 animate-spin mx-auto" />
                <p className="text-black font-black uppercase tracking-widest text-[10px]">Processing Transation...</p>
              </div>
            )}

            {paymentStatus === 'SUCCESS' && (
              <div className="p-10 text-center space-y-6 animate-in zoom-in-95">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-black text-center uppercase tracking-tighter">Funds Added</h3>
                  <p className="text-gray-500 text-[10px] mt-1 text-center uppercase font-bold">Ledger updated successfully.</p>
                </div>
                <button 
                  onClick={() => { setModal(null); setPaymentStatus('IDLE'); }}
                  className="w-full bg-black text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px]"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletPage;
