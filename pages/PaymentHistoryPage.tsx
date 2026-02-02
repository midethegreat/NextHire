
import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  Mail, 
  ChevronDown, 
  Calendar,
  Building2,
  MoreHorizontal,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Clock,
  Code2,
  FileText,
  X,
  ShieldAlert
} from 'lucide-react';

interface Transaction {
  id: string;
  type: string;
  amount: number;
  date: string;
  time: string;
  status: string;
  detail: string;
  category: string;
}

const ReceiptPrintTemplate: React.FC<{ tx: Transaction }> = ({ tx }) => {
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div id="receipt-print-area" className="hidden print:block p-12 bg-white text-black min-h-screen">
      <style>{`
        @media print {
          @page { margin: 20mm; }
          body { background: white !important; color: black !important; }
          .no-print { display: none !important; }
        }
      `}</style>
      
      <div className="flex justify-between items-start border-b-2 border-emerald-500 pb-8 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-emerald-500 rounded flex items-center justify-center">
              <Code2 className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">NextHire<span className="text-emerald-600">Labs</span></span>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Skill-Verification & Talent Protocol</p>
        </div>
        <div className="text-right">
          <h1 className="text-3xl font-black uppercase tracking-tight mb-1">Receipt</h1>
          <p className="text-sm font-bold text-gray-500 uppercase">{tx.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Issued To</h4>
          <p className="text-lg font-black uppercase">TechFlow Inc.</p>
          <p className="text-sm text-gray-600 font-medium">Verified Corporate Entity</p>
          <p className="text-sm text-gray-600 font-medium">Lagos, Nigeria</p>
        </div>
        <div className="text-right">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Transaction Details</h4>
          <p className="text-sm font-bold uppercase">Date: <span className="text-black font-black">{tx.date}</span></p>
          <p className="text-sm font-bold uppercase">Time: <span className="text-black font-black">{tx.time} WAT</span></p>
          <p className="text-sm font-bold uppercase">Status: <span className="text-emerald-600 font-black">{tx.status}</span></p>
        </div>
      </div>

      <div className="border border-gray-200 rounded-xl overflow-hidden mb-12">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Description</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-6 py-8 border-b border-gray-100">
                <p className="text-base font-black uppercase tracking-tight">{tx.detail}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">{tx.category} Settlement • Proof ID: {Math.random().toString(36).substring(7).toUpperCase()}</p>
              </td>
              <td className="px-6 py-8 border-b border-gray-100 text-right">
                <p className="text-lg font-black">{formatNaira(Math.abs(tx.amount))}</p>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 font-black">
              <td className="px-6 py-6 text-right uppercase tracking-widest text-xs">Total Amount</td>
              <td className="px-6 py-6 text-right text-xl">{formatNaira(Math.abs(tx.amount))}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex justify-between items-end mt-auto pt-12 border-t border-gray-100">
        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="text-emerald-600 w-6 h-6" />
            <span className="text-xs font-black uppercase text-emerald-700">Verified by NextHire Protocol</span>
          </div>
          <p className="text-[10px] text-gray-400 font-medium leading-relaxed uppercase">
            This document serves as an official receipt for verified talent capital distribution. Authenticity can be verified on the NextHire public ledger.
          </p>
        </div>
        <div className="text-right">
           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Corporate Seal</p>
           <div className="inline-block w-24 h-24 border-4 border-emerald-100 rounded-full flex items-center justify-center relative opacity-30">
              <Code2 className="text-emerald-600 w-10 h-10" />
              <div className="absolute inset-0 border-2 border-emerald-500 rounded-full scale-90 border-dashed animate-spin-slow"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

const TransactionDetailView: React.FC<{ tx: Transaction; onBack: () => void }> = ({ tx, onBack }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPDF = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      window.print();
    }, 1200);
  };

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-20 px-4">
      <ReceiptPrintTemplate tx={tx} />

      <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group no-print">
        <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
        Back to Ledger
      </button>

      <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 md:p-12 text-center shadow-2xl relative overflow-hidden no-print">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <ShieldCheck className="w-40 h-40 text-emerald-500" />
        </div>
        
        <div className={`w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center ${tx.amount > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-white/5 text-gray-400'}`}>
           {tx.amount > 0 ? <ArrowDownRight className="w-10 h-10" /> : <ArrowUpRight className="w-10 h-10" />}
        </div>
        
        <h2 className="text-4xl font-black text-white mb-2">
          {tx.amount > 0 ? '+' : ''}{formatNaira(Math.abs(tx.amount))}
        </h2>
        <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">{tx.detail}</p>
        
        <div className="mt-10 pt-8 border-t border-white/5 grid grid-cols-2 gap-8 text-left">
           <div className="space-y-1">
              <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Transaction ID</p>
              <p className="text-xs font-bold text-white flex items-center gap-2">{tx.id} <Copy className="w-3 h-3 text-gray-700 hover:text-emerald-500 cursor-pointer" /></p>
           </div>
           <div className="space-y-1">
              <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Category</p>
              <p className="text-xs font-bold text-white uppercase">{tx.category}</p>
           </div>
           <div className="space-y-1">
              <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Settlement Date</p>
              <p className="text-xs font-bold text-white">{tx.date} • {tx.time}</p>
           </div>
           <div className="space-y-1">
              <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Verified Status</p>
              <span className={`inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest ${tx.status === 'Completed' ? 'text-emerald-500' : 'text-amber-500'}`}>
                {tx.status === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />} {tx.status}
              </span>
           </div>
        </div>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-[32px] p-8 space-y-6 shadow-2xl no-print">
         <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Audit Trail</h3>
         <div className="space-y-6">
            <div className="flex gap-4 relative">
               <div className="absolute left-[7px] top-6 bottom-0 w-px bg-emerald-500/20"></div>
               <div className="w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981] z-10 mt-1"></div>
               <div>
                  <p className="text-xs font-black text-white uppercase">Proof Verified</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">Audit complete by TechFlow board</p>
               </div>
            </div>
            <div className="flex gap-4 relative">
               <div className="absolute left-[7px] top-6 bottom-0 w-px bg-emerald-500/20"></div>
               <div className="w-4 h-4 rounded-full bg-emerald-500/40 z-10 mt-1"></div>
               <div>
                  <p className="text-xs font-black text-white uppercase">Capital Escrow Released</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">Funds moved to student wallet</p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10 z-10 mt-1"></div>
               <div>
                  <p className="text-xs font-black text-gray-600 uppercase">External Withdrawal</p>
                  <p className="text-[10px] text-gray-700 font-bold uppercase mt-0.5">Awaiting user trigger</p>
               </div>
            </div>
         </div>
      </div>

      <button 
        onClick={handleDownloadPDF}
        disabled={isGenerating}
        className="w-full bg-emerald-500 text-black py-5 rounded-[24px] font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 no-print transition-all"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Generating PDF...
          </>
        ) : (
          <>
            <FileText className="w-4 h-4" /> Download Receipt
          </>
        )}
      </button>
    </div>
  );
};

const PaymentHistoryPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ year: '2025', month: 'All', type: 'All' });
  const [sendingStatus, setSendingStatus] = useState<'IDLE' | 'CONFIRM' | 'SENDING' | 'SENT'>('IDLE');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const transactions: Transaction[] = [
    { id: 'TX-99021', type: 'Payout', amount: -250000, date: 'Jan 20, 2025', time: '14:32', status: 'Completed', detail: 'React Dashboard Challenge (Alex J.)', category: 'Milestone' },
    { id: 'TX-99018', type: 'Deposit', amount: 2500000, date: 'Jan 18, 2025', time: '09:15', status: 'Completed', detail: 'Quarterly Hiring Budget Top-up', category: 'Funding' },
    { id: 'TX-98995', type: 'Payout', amount: -450000, date: 'Jan 15, 2025', time: '11:05', status: 'Processing', detail: 'Rust Systems Task (Sarah C.)', category: 'Milestone' },
    { id: 'TX-98942', type: 'Deposit', amount: 1500000, date: 'Dec 12, 2024', time: '16:45', status: 'Completed', detail: 'Ad-hoc Recruitment Fund', category: 'Funding' },
    { id: 'TX-98810', type: 'Payout', amount: -150000, date: 'Nov 05, 2024', time: '10:20', status: 'Completed', detail: 'Technical Writing (Zoe W.)', category: 'One-off' },
  ];

  const handleSendStatement = () => {
    setSendingStatus('SENDING');
    setTimeout(() => {
      setSendingStatus('SENT');
      setTimeout(() => {
        setSendingStatus('IDLE');
        setConfirmEmail('');
      }, 3000);
    }, 2000);
  };

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const months = ["All", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  if (selectedTx) {
    return <TransactionDetailView tx={selectedTx} onBack={() => setSelectedTx(null)} />;
  }

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500 pb-20 overflow-x-hidden">
      {/* Sent Success Toast */}
      {sendingStatus === 'SENT' && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4">
          <div className="bg-emerald-500 text-black px-6 py-3 rounded-2xl flex items-center gap-3 font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-emerald-500/20">
            <CheckCircle2 className="w-4 h-4" /> Statement Dispatched to {confirmEmail}
          </div>
        </div>
      )}

      {/* Email Confirmation Modal */}
      {sendingStatus === 'CONFIRM' && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={() => setSendingStatus('IDLE')}></div>
          <div className="bg-[#111] border border-white/10 rounded-[32px] md:rounded-[40px] w-full max-w-md p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl">
            <button onClick={() => setSendingStatus('IDLE')} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
            <div className="w-16 h-16 bg-emerald-500/10 rounded-3xl flex items-center justify-center mb-8">
              <Mail className="w-8 h-8 text-emerald-500" />
            </div>
            <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Confirm Destination</h3>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-8">Enter your Gmail address to receive the encrypted statement.</p>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[9px] font-black text-gray-600 uppercase tracking-widest ml-1">Gmail Address</label>
                <input 
                  type="email" 
                  value={confirmEmail}
                  onChange={(e) => setConfirmEmail(e.target.value)}
                  placeholder="name@gmail.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none font-bold" 
                />
              </div>
              <button 
                disabled={!confirmEmail.includes('@')}
                onClick={handleSendStatement}
                className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl hover:bg-emerald-400 disabled:opacity-50 transition-all"
              >
                Dispatch Statement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation & Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1 no-print">
        <div className="space-y-4">
          <button 
            onClick={onBack} 
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
            Treasury Overview
          </button>
          <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight">Payment <span className="text-emerald-500">History</span></h1>
          <p className="text-gray-500 text-[10px] md:text-sm max-w-md uppercase font-bold tracking-tight">Detailed ledger of all inward and outward capital movement.</p>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
          <button 
            onClick={() => setSendingStatus('CONFIRM')}
            className="w-full md:w-auto bg-emerald-500 text-black px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 flex items-center justify-center gap-2"
          >
            <Mail className="w-3.5 h-3.5" /> STATEMENT
          </button>
        </div>
      </header>

      {/* Advanced Filter Bar (Simplified) */}
      <div className="bg-[#111] border border-white/5 rounded-2xl md:rounded-[32px] p-1 md:p-2 flex flex-col lg:flex-row gap-2 items-center shadow-2xl mx-1 no-print">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          <input 
            type="text" 
            placeholder="Search Reference..." 
            className="w-full bg-transparent border-none py-4 md:py-5 pl-12 md:pl-14 pr-6 text-[10px] md:text-xs text-white outline-none placeholder:text-gray-700 font-bold uppercase tracking-widest" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 p-1.5 bg-black/40 rounded-xl md:rounded-3xl w-full lg:w-auto">
          <div className="relative flex-1 lg:flex-none">
            <select 
              className="w-full appearance-none bg-[#161616] border border-white/5 rounded-lg md:rounded-2xl pl-3 pr-8 py-2.5 text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-white outline-none cursor-pointer"
              value={filters.month}
              onChange={(e) => setFilters({...filters, month: e.target.value})}
            >
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-600 pointer-events-none" />
          </div>

          <div className="relative flex-1 lg:flex-none">
            <select 
              className="w-full appearance-none bg-[#161616] border border-white/5 rounded-lg md:rounded-2xl pl-3 pr-8 py-2.5 text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-white outline-none cursor-pointer"
              value={filters.year}
              onChange={(e) => setFilters({...filters, year: e.target.value})}
            >
              <option value="2025">2025</option>
              <option value="2026">2026</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-600 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Desktop Ledger Table (Hidden on Mobile) */}
      <div className="hidden md:block bg-[#111] border border-white/5 rounded-[40px] overflow-hidden shadow-2xl mx-1 no-print">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] border-b border-white/5">
                <th className="px-8 py-6 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em]">Reference / Date</th>
                <th className="px-8 py-6 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em]">Detail</th>
                <th className="px-8 py-6 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em]">Category</th>
                <th className="px-8 py-6 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-6 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] text-right">Amount (NGN)</th>
                <th className="px-8 py-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {transactions.map((t) => (
                <tr key={t.id} onClick={() => setSelectedTx(t)} className="group hover:bg-white/[0.01] transition-colors cursor-pointer">
                  <td className="px-8 py-7">
                    <p className="text-[10px] font-black text-white mb-1.5 tracking-wider">{t.id}</p>
                    <div className="flex items-center gap-2 text-[8px] text-gray-500 font-bold uppercase tracking-widest">
                      <Calendar className="w-3 h-3 text-emerald-500/50" /> {t.date}
                    </div>
                  </td>
                  <td className="px-8 py-7">
                    <div className="flex items-center gap-4">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        t.amount > 0 ? 'bg-blue-500/10 text-blue-500' : 'bg-emerald-500/10 text-emerald-500'
                      }`}>
                        {t.amount > 0 ? <ArrowDownRight className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-white group-hover:text-emerald-500 transition-colors uppercase tracking-tight leading-tight">{t.detail}</p>
                        <p className="text-[8px] text-gray-500 mt-1 font-medium uppercase tracking-widest">at {t.time}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-7 text-[9px] text-gray-400 font-black uppercase tracking-widest">{t.category}</td>
                  <td className="px-8 py-7">
                    <span className={`text-[9px] font-black uppercase tracking-widest ${
                      t.status === 'Completed' ? 'text-emerald-500' : 'text-amber-500'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-8 py-7 text-right">
                    <p className="text-sm font-black tracking-tight text-white">
                      {t.amount > 0 ? '+' : ''}{formatNaira(Math.abs(t.amount))}
                    </p>
                  </td>
                  <td className="px-8 py-7 text-right">
                    <button className="p-2 text-gray-700 hover:text-white transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Stacked Card View (Visible on Mobile) */}
      <div className="md:hidden space-y-4 px-1 no-print">
        {transactions.map((t) => (
          <div key={t.id} onClick={() => setSelectedTx(t)} className="bg-[#111] border border-white/5 rounded-2xl p-5 space-y-4 shadow-lg active:scale-[0.98] transition-transform cursor-pointer">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-1">{t.id}</p>
                <div className="flex items-center gap-2 text-[9px] text-gray-600 font-bold uppercase tracking-widest">
                  <Calendar className="w-3 h-3" /> {t.date} • {t.time}
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                t.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
              }`}>
                {t.status}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                t.amount > 0 ? 'bg-blue-500/10 text-blue-500' : 'bg-white/5 text-gray-500'
              }`}>
                {t.amount > 0 ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-white line-clamp-1">{t.detail}</p>
                <p className="text-[9px] text-gray-600 uppercase font-black tracking-widest mt-0.5">{t.category}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex justify-between items-center">
              <p className="text-[9px] text-gray-600 font-black uppercase tracking-widest">Net Transaction</p>
              <p className={`text-base font-black tracking-tight ${t.amount > 0 ? 'text-emerald-500' : 'text-white'}`}>
                {t.amount > 0 ? '+' : ''}{formatNaira(Math.abs(t.amount))}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination / Summary Footer */}
      <div className="p-6 md:p-8 bg-[#111] border border-white/5 rounded-2xl md:rounded-[40px] flex flex-col sm:flex-row justify-between items-center gap-6 shadow-xl mx-1 no-print">
        <p className="text-[9px] md:text-[10px] font-bold text-gray-600 uppercase tracking-widest">
          Showing <span className="text-white">5</span> of <span className="text-white">128</span> entries
        </p>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-all">Previous</button>
          <button className="flex-1 sm:flex-none px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:bg-emerald-500 hover:text-black transition-all">Next</button>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistoryPage;
