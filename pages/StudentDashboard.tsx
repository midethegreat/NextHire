
import React, { useState } from 'react';
import { Trophy, Code2, CheckCircle, Wallet, Award, ArrowRight, ShieldAlert, ShieldCheck, Zap, MapPin, Layers, Clock, Star, Sparkles, MessageSquare, ChevronRight, Search, BookOpen, Play, Lock } from 'lucide-react';
import StatCard from '../components/StatCard';
import { ActivityChart } from '../components/DashboardCharts';
import { MOCK_CHALLENGES, MOCK_HACKATHONS } from '../constants';

interface StudentDashboardProps {
  onBrowse: () => void;
  onVerify: () => void;
  onWithdraw: () => void;
  onSelectChallenge?: (id: string) => void;
  onSelectHackathon?: (id: string) => void;
  onViewBadges?: (id?: string) => void;
  onMessage?: () => void;
  onViewAcademy?: () => void;
  isVerified?: boolean;
  stats: {
    completed: number;
    avgMastery: number;
    rank: string;
  };
  walletBalance: number;
}

const DATA_7D = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 1100 },
];

const AVAILABLE_BADGES = [
  { id: 'earn-1', name: 'Systems Architect', req: 'Complete 3 Hard Rust Challenges', icon: Layers },
  { id: 'earn-2', name: 'UI Maestro', req: 'Maintain 95%+ score across 5 projects', icon: Sparkles },
  { id: 'earn-3', name: 'Security Auditor', req: 'Submit 2 Smart Contract Audits', icon: ShieldCheck },
];

const TRENDING_COURSES = [
  { id: 'c1', title: 'Advanced Rust Memory Safety', category: 'Systems', level: 'Advanced', students: '1.2k', thumbnail: 'https://images.unsplash.com/photo-1629904853716-f0bc54ea4813?q=80&w=2670&auto=format&fit=crop' },
  { id: 'c2', title: 'Mastering Framer Motion 3D', category: 'Frontend', level: 'Intermediate', students: '856', thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop' }
];

const StudentDashboard: React.FC<StudentDashboardProps> = ({ 
  onBrowse, onVerify, onWithdraw, onSelectChallenge, onSelectHackathon, onViewBadges, onMessage, onViewAcademy, isVerified = false, stats, walletBalance
}) => {
  const [timeRange, setTimeRange] = useState<'7D' | '30D'>('7D');
  const [searchQuery, setSearchQuery] = useState('');

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500 overflow-x-hidden">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-1">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <h1 className="text-xl md:text-4xl font-black text-white uppercase tracking-tighter shrink-0">Alex <span className="text-emerald-500">Johnson</span></h1>
             <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full border shrink-0 ${
               isVerified 
                 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' 
                 : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
             }`}>
                {isVerified ? <ShieldCheck className="w-2.5 h-2.5" /> : <ShieldAlert className="w-2.5 h-2.5" />}
                <span className="text-[7px] md:text-[8px] font-black uppercase tracking-widest">{isVerified ? 'Verified' : 'Unverified'}</span>
             </div>
          </div>
          <p className="text-[11px] md:text-base text-gray-500 font-medium">Top 5% contributors this month.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative group w-full md:min-w-64">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
             <input 
               type="text" 
               placeholder="Search protocol..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-[#111] border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-[10px] text-white outline-none focus:border-emerald-500/50 transition-all font-bold"
             />
          </div>
          <button 
            onClick={isVerified ? onBrowse : onVerify}
            className="w-full sm:w-auto bg-emerald-500 text-black px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
          >
            {isVerified ? 'New Challenge' : 'Unlock Challenges'} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {!isVerified && (
        <div className="bg-[#111] border border-emerald-500/20 p-4 sm:p-6 rounded-[28px] text-white relative overflow-hidden group shadow-2xl animate-in slide-in-from-top-2 duration-700">
           <div className="absolute inset-0 bg-emerald-500/[0.02] pointer-events-none"></div>
           <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
             <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20 shadow-xl shrink-0">
                   <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-500" />
                </div>
                <div>
                   <h3 className="text-base sm:text-xl font-black uppercase tracking-tight">Complete Professional Audit</h3>
                   <p className="text-[10px] sm:text-xs text-gray-500 font-medium uppercase tracking-widest mt-0.5">Unlock global payouts and direct recruiter headhunting.</p>
                </div>
             </div>
             <button 
               onClick={onVerify}
               className="w-full sm:w-auto bg-emerald-500 text-black px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 flex items-center justify-center gap-2"
             >
               Verify Identity <ArrowRight className="w-3.5 h-3.5" />
             </button>
           </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        <StatCard label="Challenges" value={stats.completed} icon={Code2} trend="+3" trendUp />
        <StatCard label="Avg Mastery" value={`${stats.avgMastery}%`} icon={Trophy} trend="+2%" trendUp />
        <StatCard label="Net Worth" value={formatNaira(walletBalance)} icon={Wallet} />
        <StatCard label="Ranking" value={stats.rank} icon={Award} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
        <div className="lg:col-span-2 space-y-8">
          
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs sm:text-lg font-black text-white flex items-center gap-2 tracking-tight uppercase">
                <Star className="text-emerald-500 w-3.5 h-3.5 fill-emerald-500" /> Mastery Path
              </h2>
              {isVerified && (
                <button 
                  onClick={() => onViewBadges?.()}
                  className="text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:text-emerald-400 transition-colors"
                >
                  Inventory
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {AVAILABLE_BADGES.map(badge => (
                <div 
                  key={badge.id}
                  onClick={() => isVerified ? onViewBadges?.(badge.id) : onVerify()}
                  className={`bg-[#111] border p-5 rounded-2xl transition-all cursor-pointer group shadow-xl ${
                    isVerified ? 'border-white/5 hover:border-emerald-500/40' : 'border-white/5 opacity-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                      {isVerified ? <badge.icon className="w-4 h-4 text-gray-500 group-hover:text-emerald-500 transition-colors" /> : <Lock className="w-4 h-4 text-gray-600" />}
                    </div>
                  </div>
                  <h4 className="text-[10px] font-black text-white uppercase tracking-tight mb-0.5">{badge.name}</h4>
                  <p className="text-[8px] text-gray-600 font-bold uppercase leading-relaxed">{isVerified ? badge.req : 'Verification required'}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs sm:text-lg font-black text-white flex items-center gap-2 tracking-tight uppercase">
                <BookOpen className="text-emerald-500 w-3.5 h-3.5" /> Trending Academy
              </h2>
              <button 
                onClick={onViewAcademy}
                className="text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:text-emerald-400 transition-colors"
              >
                Full Syllabus
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {TRENDING_COURSES.map(course => (
                 <div 
                  key={course.id}
                  onClick={onViewAcademy}
                  className="bg-[#111] border border-white/5 rounded-3xl overflow-hidden group hover:border-emerald-500/40 transition-all cursor-pointer shadow-2xl"
                 >
                   <div className="relative h-24 shrink-0">
                      <img src={course.thumbnail} className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700" alt="" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent"></div>
                      <div className="absolute bottom-2 left-2">
                         <span className="px-1.5 py-0.5 bg-black/80 text-emerald-500 text-[7px] font-black uppercase rounded border border-white/5">{course.category}</span>
                      </div>
                   </div>
                   <div className="p-4 space-y-3">
                      <h3 className="text-[11px] font-black text-white group-hover:text-emerald-500 transition-colors uppercase leading-tight line-clamp-1">{course.title}</h3>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-1 text-[8px] text-gray-500 font-bold uppercase">
                            <Clock className="w-2.5 h-2.5" /> {course.level}
                         </div>
                         <div className="flex items-center gap-1 text-[8px] text-emerald-500/60 font-black uppercase">
                            <Play className="w-2.5 h-2.5 fill-current" /> {course.students} Auditing
                         </div>
                      </div>
                   </div>
                 </div>
               ))}
            </div>
          </section>
          
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs sm:text-lg font-black text-white flex items-center gap-2 tracking-tight uppercase">
                <Zap className="text-emerald-500 w-3.5 h-3.5 fill-emerald-500" /> Elite Hackathons
              </h2>
              {isVerified && (
                <button 
                  onClick={onBrowse}
                  className="text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:text-emerald-400 transition-colors"
                >
                  View Arena
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_HACKATHONS.map(hack => (
                <div 
                  key={hack.id}
                  onClick={() => isVerified ? onSelectHackathon?.(hack.id) : onVerify()}
                  className={`group relative bg-[#0f0f0f] border rounded-3xl overflow-hidden transition-all duration-500 shadow-2xl cursor-pointer flex flex-col ${
                    isVerified ? 'border-white/5 hover:border-emerald-500/40' : 'border-white/5 opacity-50'
                  }`}
                >
                  <div className="relative h-32 overflow-hidden shrink-0">
                    <img 
                      src={hack.bannerUrl} 
                      alt={hack.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[30%] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/40 to-transparent"></div>
                    {!isVerified && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                         <div className="flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-xl border border-white/10">
                            <Lock className="w-3 h-3 text-emerald-500" />
                            <span className="text-[8px] font-black uppercase text-white tracking-widest">Verified Only</span>
                         </div>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 bg-emerald-500 text-black text-[7px] font-black uppercase tracking-widest rounded shadow-xl">
                        {hack.status}
                      </span>
                    </div>
                  </div>

                  <div className="px-4 pb-4 -mt-3 relative z-10 flex-1 flex flex-col space-y-3">
                    <div>
                      <h3 className="text-[12px] font-black text-white leading-tight mb-1 group-hover:text-emerald-500 transition-colors uppercase tracking-tight line-clamp-1">
                        {hack.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[7px] text-gray-500 font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1"><MapPin className="w-2 h-2 text-emerald-500" /> Virtual</span>
                        <span className="text-gray-800">|</span>
                        <span className="truncate">{hack.organizer}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5 mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Trophy className="w-2.5 h-2.5 text-emerald-500" />
                        <span className="text-[7px] font-black text-gray-500 uppercase tracking-widest">Pool</span>
                      </div>
                      <span className="text-[11px] font-black text-white">${hack.prizePool.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#111] border border-white/5 p-5 rounded-3xl shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-black text-white uppercase tracking-tight">Mastery Growth</h2>
              <div className="flex bg-[#161616] p-0.5 rounded-lg border border-white/5">
                <button 
                  onClick={() => setTimeRange('7D')}
                  className={`px-2 py-0.5 text-[8px] font-black rounded uppercase transition-all ${timeRange === '7D' ? 'bg-emerald-500 text-black' : 'text-gray-500 hover:text-white'}`}
                >
                  7D
                </button>
              </div>
            </div>
            <ActivityChart data={DATA_7D} />
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-[#111] border border-white/5 p-6 rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-md font-black text-white uppercase tracking-tighter">Hot Tasks</h2>
              <button onClick={isVerified ? onBrowse : onVerify} className="text-emerald-500 text-[8px] font-black uppercase tracking-widest hover:underline">{isVerified ? 'Arena' : 'Unlock'}</button>
            </div>
            <div className="flex flex-col gap-3 relative">
              {!isVerified && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-20 rounded-2xl flex flex-col items-center justify-center text-center p-4">
                  <Lock className="w-8 h-8 text-emerald-500 mb-2" />
                  <p className="text-[10px] font-black text-white uppercase tracking-widest">Verification Required</p>
                  <p className="text-[8px] text-gray-400 font-bold uppercase mt-1">Unlock global bounties via professional audit.</p>
                </div>
              )}
              {MOCK_CHALLENGES.slice(0, 3).map((ch) => (
                <div 
                  key={ch.id} 
                  onClick={() => isVerified ? onSelectChallenge?.(ch.id) : onVerify()}
                  className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl hover:border-emerald-500/30 transition-all cursor-pointer group shadow-sm flex flex-col gap-3 w-full"
                >
                  <div className="flex justify-between items-start">
                    <span className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 text-[7px] font-black uppercase tracking-widest rounded border border-emerald-500/20">
                      <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div> LIVE
                    </span>
                    <span className="text-[10px] font-black text-white tracking-tight">${ch.reward}</span>
                  </div>
                  <h3 className="text-[11px] font-black text-gray-300 group-hover:text-emerald-500 transition-colors uppercase tracking-tight line-clamp-2 leading-tight">
                    {ch.title}
                  </h3>
                  <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-1 text-[8px] text-gray-600 font-bold uppercase tracking-widest">
                      <Clock className="w-2.5 h-2.5" /> 48H
                    </div>
                    <ChevronRight className="w-3 h-3 text-gray-800 group-hover:text-emerald-500 transition-all" />
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={isVerified ? onBrowse : onVerify}
              className="w-full mt-6 py-3 rounded-xl bg-white/5 border border-white/10 text-[8px] font-black uppercase tracking-widest hover:bg-white/10 transition-all text-gray-400 hover:text-white"
            >
              {isVerified ? 'Enter Task Arena' : 'Unlock Bounty Arena'}
            </button>
          </div>

          <div className="bg-[#111] border border-white/5 p-6 rounded-3xl shadow-2xl relative overflow-hidden group">
             <div className="flex items-center justify-between mb-6">
               <h2 className="text-md font-black text-white uppercase tracking-tighter">Messages</h2>
               <button onClick={isVerified ? onMessage : onVerify} className="text-emerald-500 text-[8px] font-black uppercase tracking-widest hover:underline">{isVerified ? 'Inbox' : 'Unlock'}</button>
             </div>
             <div className="space-y-3 relative">
                {!isVerified && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-20 rounded-2xl flex flex-col items-center justify-center text-center p-4">
                    <Lock className="w-8 h-8 text-emerald-500 mb-2" />
                    <p className="text-[10px] font-black text-white uppercase tracking-widest">Encrypted</p>
                    <p className="text-[8px] text-gray-400 font-bold uppercase mt-1">Verify identity to contact recruiters.</p>
                  </div>
                )}
                {[1, 2].map(i => (
                  <div key={i} onClick={isVerified ? onMessage : onVerify} className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:border-emerald-500/30 cursor-pointer transition-all">
                     <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center font-black text-[9px] text-gray-500">{i === 1 ? 'TF' : 'SL'}</div>
                     <div className="flex-1 min-w-0">
                        <p className="text-[9px] font-black text-white uppercase truncate">{i === 1 ? 'TechFlow HR' : 'Solana Labs'}</p>
                        <p className="text-[7px] text-gray-500 font-bold uppercase truncate">New update on your audit...</p>
                     </div>
                     <div className="w-1 h-1 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]"></div>
                  </div>
                ))}
             </div>
             <button 
              onClick={isVerified ? onMessage : onVerify}
              className="w-full mt-6 py-3 rounded-xl bg-emerald-500 text-black text-[8px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
             >
               <MessageSquare className="w-3.5 h-3.5" /> {isVerified ? 'Open Messages' : 'Verify for Inbox'}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
