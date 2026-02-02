
import React, { useState, useRef } from 'react';
import { 
  Bell, 
  ShieldCheck, 
  Wallet, 
  Code2, 
  Trash2, 
  MessageSquare,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Square,
  CheckSquare,
  X,
  Clock,
  Shield,
  ExternalLink,
  Target,
  ArrowLeft,
  Calendar,
  AlertCircle,
  CheckCircle2,
  CalendarDays,
  UserCheck
} from 'lucide-react';

interface Notification {
  id: number;
  type: string;
  title: string;
  desc: string;
  time: string;
  icon: React.ElementType;
  color: string;
  unread: boolean;
  actionType: 'view-more' | 'transaction' | 'now' | 'interview';
  metadata?: any;
}

interface NotificationsPageProps {
  onViewTransaction?: () => void;
  onParticipateChallenge?: (id?: string) => void;
  onScheduleInterview?: (text: string) => void;
}

const NotificationsPage: React.FC<NotificationsPageProps> = ({ 
  onViewTransaction, 
  onParticipateChallenge,
  onScheduleInterview 
}) => {
  const [filter, setFilter] = useState<'All' | 'Unread' | 'Rewards'>('All');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [selectionMode, setSelectionMode] = useState(false);
  const [detailNotif, setDetailNotif] = useState<Notification | null>(null);
  const [showInterviewForm, setShowInterviewForm] = useState<Notification | null>(null);
  
  // Interview Flow State
  const [interviewFlow, setInterviewFlow] = useState<'OVERVIEW' | 'RESCHEDULE'>('OVERVIEW');
  const [rescheduleData, setRescheduleData] = useState({
    date: '',
    time: '',
    note: ''
  });

  // Fixed Mock Time for Demo
  const FIXED_DATE = "February 28, 2026";
  const FIXED_TIME = "14:00 (WAT)";

  const [notifs, setNotifs] = useState<Notification[]>([
    { id: 1, type: 'KYC', title: 'Identity Verified', desc: 'Your KYC audit is complete. High-reward challenges are now unlocked.', time: '2h ago', icon: ShieldCheck, color: 'text-emerald-500', unread: true, actionType: 'view-more', metadata: { ip: '192.168.1.1', location: 'Lagos, NG', status: 'Success', node: 'Primary-ID-01' } },
    { id: 2, type: 'PAYMENT', title: 'Payment Dispatched', desc: '₦45,000.00 has been sent to your Zenith Bank account.', time: '5h ago', icon: Wallet, color: 'text-blue-500', unread: true, actionType: 'transaction', metadata: { ref: 'TX-1029384', amount: '₦45,000.00', method: 'Zenith Payout' } },
    { id: 4, type: 'MESSAGE', title: 'Interview Request', desc: 'TechFlow Inc. wants to conduct a technical round for "Senior Frontend". Slot assigned.', time: '2d ago', icon: MessageSquare, color: 'text-emerald-500', unread: true, actionType: 'interview', metadata: { company: 'TechFlow Inc.', role: 'Senior Frontend' } },
    { id: 3, type: 'CHALLENGE', title: 'New Challenge Alert', desc: 'Solana Labs just posted a new Rust task with a ₦800k reward.', time: '1d ago', icon: Code2, color: 'text-purple-500', unread: false, actionType: 'now', metadata: { reward: '₦800,000', company: 'Solana Labs', stack: 'Rust, Anchor' } },
  ]);

  const handleAction = (n: Notification, e: React.MouseEvent) => {
    e.stopPropagation();
    if (n.actionType === 'transaction') onViewTransaction?.();
    else if (n.actionType === 'now') onParticipateChallenge?.();
    else if (n.actionType === 'interview') {
      setShowInterviewForm(n);
      setInterviewFlow('OVERVIEW');
    }
    else setDetailNotif(n);
  };

  const handleAcceptSlot = () => {
    const msg = `[INTERVIEW ACCEPTED] I have confirmed the assigned technical audit slot for ${FIXED_DATE} at ${FIXED_TIME}. Ready for verification.`;
    onScheduleInterview?.(msg);
    setShowInterviewForm(null);
  };

  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `[RESCHEDULE REQUEST] I am requesting to move the interview. Suggested new node: ${rescheduleData.date} at ${rescheduleData.time}. Reason: ${rescheduleData.note || 'None'}`;
    onScheduleInterview?.(msg);
    setShowInterviewForm(null);
  };

  const filteredNotifs = notifs.filter(n => {
    if (filter === 'Unread') return n.unread;
    if (filter === 'Rewards') return n.type === 'PAYMENT';
    return true;
  });

  if (showInterviewForm) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 md:space-y-8 animate-in fade-in duration-500 pb-20 px-4 sm:px-0">
        <div className="flex items-center justify-between">
          <button onClick={() => setShowInterviewForm(null)} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
          </button>
          <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500/60 uppercase tracking-widest bg-emerald-500/5 px-4 py-2 rounded-2xl border border-emerald-500/10">
            <ShieldCheck className="w-3.5 h-3.5" /> Direct Invitation
          </div>
        </div>

        <div className="bg-[#111] border border-white/5 rounded-[40px] p-6 md:p-12 shadow-2xl">
          {interviewFlow === 'OVERVIEW' ? (
            <div className="max-w-lg mx-auto text-center space-y-10 animate-in slide-in-from-bottom-4 duration-500">
              <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                <CalendarDays className="w-12 h-12 text-emerald-500" />
              </div>
              
              <div className="space-y-3">
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Fixed Slot Assigned</h2>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-widest leading-relaxed">
                  TechFlow Inc. has requested an immediate technical audit of your verified skills for the Senior Frontend role.
                </p>
              </div>

              <div className="bg-emerald-500/[0.03] border border-emerald-500/10 p-8 rounded-[32px] space-y-4">
                 <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em]">Proposed Audit Window</p>
                 <div>
                   <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{FIXED_DATE}</h3>
                   <p className="text-lg font-bold text-gray-400 uppercase tracking-tight">at {FIXED_TIME}</p>
                 </div>
              </div>

              <div className="space-y-4 pt-6">
                <button 
                  onClick={handleAcceptSlot}
                  className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-500/20 flex items-center justify-center gap-3"
                >
                  Confirm & Send Memo <CheckCircle2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setInterviewFlow('RESCHEDULE')}
                  className="w-full bg-white/5 text-gray-400 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-white/10 transition-colors border border-white/5"
                >
                  Request Reschedule
                </button>
              </div>
              
              <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-start gap-4 text-left">
                 <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                 <p className="text-[11px] text-emerald-200/60 leading-relaxed font-black uppercase tracking-tight">
                    Accepting this invitation locks the node. Failure to attend may impact your professional reliability index.
                 </p>
              </div>
            </div>
          ) : (
            <div className="max-w-lg mx-auto space-y-8 animate-in slide-in-from-right-4 duration-500">
               <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Reschedule Request</h3>
                <button onClick={() => setInterviewFlow('OVERVIEW')} className="text-[9px] font-black text-gray-500 hover:text-white uppercase tracking-widest flex items-center gap-1">
                  <ChevronLeft className="w-3 h-3" /> Back
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Suggested Date</label>
                  <input 
                    required 
                    type="date" 
                    value={rescheduleData.date}
                    onChange={e => setRescheduleData({...rescheduleData, date: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Suggested Time</label>
                  <input 
                    required 
                    type="time" 
                    value={rescheduleData.time}
                    onChange={e => setRescheduleData({...rescheduleData, time: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Reason for Request</label>
                  <textarea 
                    value={rescheduleData.note}
                    onChange={e => setRescheduleData({...rescheduleData, note: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-emerald-500/50 text-sm font-medium h-32 resize-none" 
                    placeholder="Briefly explain your conflict..."
                  />
                </div>
              </div>

              <button 
                onClick={handleRescheduleSubmit}
                className="w-full py-5 bg-emerald-500 text-black rounded-2xl font-black uppercase tracking-widest text-[11px] mt-6 transition-all shadow-xl hover:bg-emerald-400"
              >
                Dispatch Reschedule Node
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (detailNotif) {
    return (
      <div className="max-w-2xl mx-auto space-y-10 animate-in slide-in-from-right-4 duration-500 pb-20">
        <button onClick={() => setDetailNotif(null)} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Activity
        </button>

        <header className="space-y-6 text-center">
          <div className={`w-24 h-24 rounded-[32px] bg-white/5 flex items-center justify-center mx-auto ${detailNotif.color} border border-white/10 shadow-2xl`}>
             <detailNotif.icon className="w-12 h-12" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter">{detailNotif.title}</h1>
            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-2 flex items-center justify-center gap-2">
              <Clock className="w-3.5 h-3.5" /> Registered {detailNotif.time}
            </p>
          </div>
        </header>

        <div className="bg-[#111] border border-white/5 rounded-[48px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <Shield className="w-40 h-40 text-emerald-500" />
          </div>

          <div className="space-y-4 relative z-10">
             <h3 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em]">Operational Briefing</h3>
             <p className="text-gray-300 text-lg font-medium leading-relaxed uppercase tracking-tight">
               {detailNotif.desc}
             </p>
          </div>

          <div className="space-y-6 relative z-10">
             <h3 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em]">Node Metadata</h3>
             <div className="bg-black/40 border border-white/5 rounded-[32px] p-8 space-y-5">
                {detailNotif.metadata && Object.entries(detailNotif.metadata).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center border-b border-white/5 pb-5 last:border-0 last:pb-0">
                     <span className="text-gray-500 font-bold uppercase tracking-widest text-[9px]">{key}</span>
                     <span className="text-white font-black tracking-tight uppercase text-xs">{String(value)}</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="flex flex-col gap-4 relative z-10 pt-4">
             <button 
               onClick={(e) => { handleAction(detailNotif, e); setDetailNotif(null); }}
               className="w-full bg-emerald-500 text-black py-6 rounded-[24px] font-black uppercase tracking-widest text-xs shadow-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-3"
             >
               {getActionText(detailNotif.actionType)} <ExternalLink className="w-4 h-4" />
             </button>
             <button 
               onClick={() => setDetailNotif(null)}
               className="w-full bg-white/5 text-gray-400 py-6 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-colors border border-white/5"
             >
               Acknowledge & Clear
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-1">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tighter">Activity <span className="text-emerald-500">Center</span></h1>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-1">Audit logs for your NextHire identity.</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-2">
              <ShieldCheck className="w-3 h-3 text-emerald-500/50" />
              <span className="text-[8px] font-black text-emerald-500/70 uppercase tracking-widest">Protocol Monitor Active</span>
            </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-4 justify-between">
        <div className="flex bg-[#111] p-1 rounded-2xl border border-white/5">
          {['All', 'Unread', 'Rewards'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t as any)}
              className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                filter === t ? 'bg-emerald-500 text-black' : 'text-gray-600 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredNotifs.length > 0 ? (
          filteredNotifs.map((n) => (
            <div 
              key={n.id} 
              className="relative overflow-hidden rounded-[32px] group"
              onClick={(e) => handleAction(n, e)}
            >
              <div 
                className={`relative bg-[#111] border rounded-[32px] p-5 sm:p-8 flex gap-4 sm:gap-6 transition-all duration-300 cursor-pointer ${
                   n.unread ? 'border-emerald-500/20 shadow-lg shadow-emerald-500/5' : 'border-white/5 hover:border-emerald-500/40'
                }`}
              >
                <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 ${n.color}`}>
                  <n.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="flex-1 space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs sm:text-lg font-black text-white leading-tight uppercase tracking-tight">{n.title}</h3>
                      {n.unread && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50 shrink-0"></div>}
                    </div>
                    <span className="text-[8px] sm:text-[10px] text-gray-600 font-bold uppercase tracking-widest shrink-0 ml-2">{n.time}</span>
                  </div>
                  <p className="text-[10px] sm:text-sm text-gray-500 leading-relaxed font-medium line-clamp-2 uppercase tracking-tight">{n.desc}</p>
                  <div className="pt-2 sm:pt-4 flex items-center justify-between">
                    <button 
                      className="text-[8px] sm:text-[9px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2 group/btn hover:underline"
                    >
                      {getActionText(n.actionType)} <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-800" />
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-24 text-center bg-[#111] rounded-[48px] border border-white/5 shadow-2xl">
            <Bell className="w-10 h-10 text-gray-800 mx-auto mb-6" />
            <h3 className="text-white font-black uppercase tracking-widest text-sm">Inbox Zero</h3>
          </div>
        )}
      </div>
    </div>
  );
};

const getActionText = (type: string) => {
  switch (type) {
    case 'transaction': return 'View Transaction';
    case 'now': return 'Participate Now';
    case 'interview': return 'View Assigned Slot';
    default: return 'View Detailed Log';
  }
};

export default NotificationsPage;
