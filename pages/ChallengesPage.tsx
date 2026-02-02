
import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Clock, 
  Send, 
  AlertCircle, 
  Briefcase, 
  Timer,
  Zap,
  Target,
  ChevronRight,
  ShieldCheck,
  XCircle,
  Users,
  Eye,
  Github,
  Globe,
  MessageSquare,
  ArrowLeft,
  X,
  Plus,
  Rocket
} from 'lucide-react';
import { MOCK_CHALLENGES } from '../constants';
import { UserRole, Submission, Challenge } from '../types';

interface ChallengesPageProps {
  onSelectChallenge?: (id: string, started?: boolean, submitted?: boolean) => void;
  onSelectHackathon?: (id: string) => void;
  onCreateChallenge?: () => void;
  activeProjectIds?: string[];
  submissions: Submission[];
  role?: UserRole;
  onMessage?: () => void;
}

const ActiveTimer: React.FC<{ seconds: number }> = ({ seconds }) => {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (s: number) => {
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
      <span className="text-[10px] sm:text-[11px] font-black text-emerald-500 tabular-nums tracking-wider">{formatTime(timeLeft)}</span>
    </div>
  );
};

const ChallengesPage: React.FC<ChallengesPageProps> = ({ 
  onSelectChallenge, 
  onCreateChallenge,
  activeProjectIds = [], 
  submissions = [],
  role = UserRole.STUDENT,
  onMessage
}) => {
  const isCompany = role === UserRole.COMPANY;
  const [activeTab, setActiveTab] = useState<'Ongoing' | 'Active' | 'Submitted' | 'Ended'>('Ongoing');
  const [managedChallengeId, setManagedChallengeId] = useState<string | null>(null);
  
  const isSubmitted = (challengeId: string) => {
    return submissions.some(sub => sub.challengeId === challengeId);
  };

  const isActive = (challengeId: string) => {
    return activeProjectIds.includes(challengeId) && !isSubmitted(challengeId);
  };

  const filteredChallenges = MOCK_CHALLENGES.filter(ch => {
    if (isCompany) return ch.companyName === 'TechFlow Inc.';
    const submitted = isSubmitted(ch.id);
    const active = isActive(ch.id);
    const ended = ch.status === 'Closed';
    const available = ch.status === 'Open' && !active && !submitted;

    if (activeTab === 'Submitted') return submitted;
    if (activeTab === 'Active') return active;
    if (activeTab === 'Ended') return ended;
    return available;
  });

  const getStatusConfig = (ch: any) => {
    if (isSubmitted(ch.id)) return { label: 'Verified', color: 'bg-emerald-500', icon: ShieldCheck, textColor: 'text-black' };
    if (isActive(ch.id)) return { label: 'Live Audit', color: 'bg-blue-500', icon: Timer, textColor: 'text-white' };
    if (ch.status === 'Closed') return { label: 'Closed', color: 'bg-gray-800', icon: XCircle, textColor: 'text-gray-400' };
    return { label: 'Active Bounty', color: 'bg-emerald-500/10', icon: Zap, textColor: 'text-emerald-500', border: 'border-emerald-500/20' };
  };

  if (isCompany && managedChallengeId) {
    const currentChallenge = MOCK_CHALLENGES.find(c => c.id === managedChallengeId);
    const currentSubmissions = submissions.filter(s => s.challengeId === managedChallengeId);

    return (
      <div className="space-y-6 md:space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
        <header className="px-1 space-y-4">
          <button onClick={() => setManagedChallengeId(null)} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> Back
          </button>
          <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter leading-tight">{currentChallenge?.title} <span className="text-emerald-500">Audits</span></h1>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {currentSubmissions.length > 0 ? currentSubmissions.map(sub => (
            <div key={sub.id} className="bg-[#111] border border-white/5 p-6 sm:p-8 rounded-[32px] flex flex-col sm:flex-row items-center justify-between gap-6 group hover:border-emerald-500/30 transition-all shadow-2xl">
              <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[22px] bg-emerald-500 text-black flex items-center justify-center font-black text-lg shadow-lg shrink-0">
                  {sub.studentName[0]}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight truncate">{sub.studentName}</h3>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Status: <span className="text-emerald-500">{sub.status}</span></p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"><Eye className="w-3.5 h-3.5" /> Audit</button>
                <button onClick={onMessage} className="flex-1 sm:flex-none px-4 py-3 bg-emerald-500 text-black rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center justify-center gap-2"><MessageSquare className="w-3.5 h-3.5" /> Chat</button>
              </div>
            </div>
          )) : (
            <div className="py-20 text-center bg-[#111] border border-dashed border-white/10 rounded-[32px] px-6">
              <Users className="w-10 h-10 text-gray-800 mx-auto mb-4" />
              <p className="text-gray-500 font-black uppercase tracking-widest text-xs">No entries detected for this mission node.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-12 animate-in fade-in duration-500 pb-20 overflow-x-hidden">
      <header className="flex flex-col gap-6 px-1">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase tracking-[0.2em]">
            <Target className="w-3 h-3" /> {isCompany ? 'Control Center' : 'Task Arena'}
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
            {isCompany ? 'My' : 'Active'} <span className="text-emerald-500">{isCompany ? 'Deployments' : 'Bounties'}</span>
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
          {isCompany && (
             <button onClick={onCreateChallenge} className="w-full sm:w-auto bg-emerald-500 text-black px-8 py-4 rounded-[20px] text-[11px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl">
               <Plus className="w-4 h-4" /> Deploy
             </button>
          )}

          {!isCompany && (
            <div className="flex bg-[#111] p-1 rounded-[20px] border border-white/5 overflow-x-auto w-full sm:w-auto scrollbar-hide shrink-0 shadow-2xl">
              {(['Ongoing', 'Active', 'Submitted', 'Ended'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 sm:flex-none px-4 sm:px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeTab === tab ? 'bg-emerald-500 text-black' : 'text-gray-600 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 px-1">
        {filteredChallenges.length > 0 ? filteredChallenges.map((ch) => {
          const submitted = isSubmitted(ch.id);
          const active = isActive(ch.id);
          const isClosed = ch.status === 'Closed';
          const status = getStatusConfig(ch);
          const StatusIcon = status.icon || Zap;
          const subCount = submissions.filter(s => s.challengeId === ch.id).length;
          
          return (
            <div 
              key={ch.id} 
              onClick={() => isCompany ? setManagedChallengeId(ch.id) : onSelectChallenge?.(ch.id, active, submitted)}
              className={`group relative bg-[#0f0f0f] border rounded-[28px] sm:rounded-[40px] p-6 sm:p-10 transition-all duration-500 flex flex-col h-full cursor-pointer overflow-hidden ${
                submitted ? 'border-emerald-500/30' : active ? 'border-blue-500/30' : 'border-white/5 hover:border-emerald-500/40'
              } ${isClosed ? 'opacity-60 grayscale-[0.4]' : ''}`}
            >
              <div className="flex justify-between items-start mb-6 sm:mb-8 relative z-10">
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest leading-none mb-2 truncate max-w-[120px]">{ch.companyName}</p>
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-widest border ${status.color} ${status.textColor} ${status.border || 'border-transparent'}`}>
                    <StatusIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> {status.label}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                   <p className="text-lg sm:text-2xl font-black text-white group-hover:text-emerald-500 transition-colors">
                      {ch.rewardType === 'Bounty' ? `$${ch.reward}` : <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />}
                   </p>
                   <p className="text-[7px] sm:text-[8px] text-gray-700 font-black uppercase tracking-widest mt-1">{ch.rewardType}</p>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4 flex-1 relative z-10">
                <h3 className="text-lg sm:text-2xl font-black text-white leading-tight uppercase tracking-tighter line-clamp-2">{ch.title}</h3>
                <p className="text-gray-500 text-[11px] sm:text-sm font-medium leading-relaxed line-clamp-3 uppercase tracking-tight">{ch.description}</p>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {ch.tags.slice(0, 3).map((tag: string) => (
                    <span key={tag} className="text-[8px] sm:text-[9px] font-black text-gray-700 uppercase tracking-widest px-2 py-1 bg-white/5 rounded-lg border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between relative z-10">
                <div className="flex items-center">
                  {isCompany ? (
                    <div className="flex items-center gap-1.5 text-[9px] text-emerald-500 font-black uppercase">
                       <Users className="w-3.5 h-3.5" /> {subCount} Entries
                    </div>
                  ) : active ? (
                    <ActiveTimer seconds={48 * 3600 - 1200} />
                  ) : (
                    <div className="flex items-center gap-1.5 text-[9px] text-gray-600 font-black uppercase">
                      <Clock className="w-3.5 h-3.5 text-emerald-500/30" /> 48H Window
                    </div>
                  )}
                </div>

                <button className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                  isCompany ? 'bg-white text-black' :
                  submitted ? 'bg-white/5 text-gray-500' : 
                  active ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' :
                  'bg-white text-black hover:bg-emerald-500 shadow-xl'
                }`}>
                  {isCompany ? 'Manage' : active ? 'Submit' : submitted ? 'Auditing' : 'Accept'}
                  {!isCompany && !active && !submitted && !isClosed && <ChevronRight className="w-3 h-3" />}
                </button>
              </div>
            </div>
          );
        }) : (
          <div className="col-span-full py-24 text-center bg-[#111] border border-dashed border-white/10 rounded-[32px] mx-1">
             <AlertCircle className="w-12 h-12 text-gray-800 mx-auto mb-4" />
             <p className="text-gray-500 font-black uppercase tracking-widest text-xs">Arena Empty</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChallengesPage;
