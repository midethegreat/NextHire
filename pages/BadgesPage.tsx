
import React, { useState, useEffect } from 'react';
import { Award, Code2, Database, Trophy, Calendar, Share2, Linkedin, Twitter, ExternalLink, ShieldCheck, X, ChevronLeft, ArrowRight, Download, Globe, BookOpen, Target, Star, Sparkles, Layers } from 'lucide-react';
import { MOCK_BADGES } from '../constants';
import { Badge } from '../types';

// Extended mock for badges to earn
const EARNABLE_BADGES = [
  { id: 'earn-1', name: 'Systems Architect', req: 'Complete 3 Hard Rust Challenges', iconType: 'backend', description: 'Master of high-performance distributed systems and memory safety.', difficulty: 'Elite', steps: ['Complete "Rust Memory Safety" Audit', 'Score 90%+ on Distributed KV Store Task', 'Submit a verified PR to an open-source systems repo'], academyCourseId: 'c1' },
  { id: 'earn-2', name: 'UI Maestro', req: 'Maintain 95%+ score across 5 projects', iconType: 'frontend', description: 'Exceptional craft in component architecture and visual storytelling.', difficulty: 'Expert', steps: ['Finish "Advanced Framer Motion" Course', 'Maintain 95% avg mastery for 5 consecutive tasks', 'Pass the "Accessibility Standards" audit'], academyCourseId: 'c2' },
  { id: 'earn-3', name: 'Security Auditor', req: 'Submit 2 Smart Contract Audits', iconType: 'event', description: 'Guardian of the blockchain. Identifying vulnerabilities before they are exploited.', difficulty: 'Master', steps: ['Complete "Cairo 1.0 Security" Workshop', 'Identify 2 high-risk bugs in the Starknet Arena', 'Pass final manual review by the Security Board'], academyCourseId: 'c1' },
];

const AcquisitionView: React.FC<{ badge: any; onBack: () => void; onGoToAcademy: (courseId: string) => void }> = ({ badge, onBack, onGoToAcademy }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-10 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm group uppercase font-black tracking-widest px-1">
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Roadmap
      </button>

      <div className="bg-[#111] border border-white/5 rounded-[32px] sm:rounded-[48px] p-8 sm:p-16 relative overflow-hidden shadow-2xl">
         <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Target className="w-48 h-48 sm:w-64 sm:h-64 text-emerald-500 rotate-12" />
         </div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8 sm:gap-12">
            <div className="w-24 h-24 sm:w-48 sm:h-48 rounded-[30px] sm:rounded-[40px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-2xl">
               <Star className="w-8 h-8 sm:w-12 sm:h-12 text-emerald-500" />
            </div>
            
            <div className="flex-1 space-y-6 sm:space-y-8 text-center md:text-left">
               <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] sm:text-[10px] font-black uppercase tracking-widest rounded-full mb-4 sm:mb-6">
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Achievement Goal
                  </div>
                  <h1 className="text-3xl sm:text-6xl font-black text-white uppercase tracking-tighter leading-tight mb-3 sm:mb-4">{badge.name}</h1>
                  <p className="text-gray-400 text-base sm:text-lg font-medium leading-relaxed max-w-xl mx-auto md:mx-0">{badge.description}</p>
               </div>

               <div className="flex flex-wrap justify-center md:justify-start gap-6 sm:gap-10">
                  <div className="space-y-1 text-center md:text-left">
                     <p className="text-[9px] sm:text-[10px] font-black text-gray-600 uppercase tracking-widest">Skill Level</p>
                     <p className="text-xl sm:text-2xl font-black text-emerald-500">{badge.difficulty || 'Expert'}</p>
                  </div>
                  <div className="w-px h-10 bg-white/5 hidden sm:block"></div>
                  <div className="space-y-1 text-center md:text-left">
                     <p className="text-[9px] sm:text-[10px] font-black text-gray-600 uppercase tracking-widest">Est. Time</p>
                     <p className="text-xl sm:text-2xl font-black text-white">~3 Weeks</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
         <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <section className="bg-[#111] border border-white/5 p-6 sm:p-8 rounded-[32px] sm:rounded-[40px] space-y-6 sm:space-y-8">
               <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">Acquisition Checklist</h3>
               <div className="space-y-3 sm:space-y-4">
                  {badge.steps?.map((step: string, i: number) => (
                    <div key={i} className="p-4 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl sm:rounded-3xl flex items-center gap-4 sm:gap-5 group hover:border-emerald-500/30 transition-all">
                       <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-gray-500 font-black group-hover:border-emerald-500 group-hover:text-emerald-500 transition-colors text-xs">
                         {i + 1}
                       </div>
                       <p className="text-xs sm:text-sm font-bold text-gray-300 group-hover:text-white transition-colors">{step}</p>
                       <ArrowRight className="w-3.5 h-3.5 ml-auto text-gray-800 group-hover:text-emerald-500 transition-colors hidden sm:block" />
                    </div>
                  ))}
               </div>
            </section>
         </div>

         <div className="space-y-6 sm:space-y-8">
            <div className="bg-gradient-to-br from-blue-600/20 to-transparent border border-blue-500/20 p-6 sm:p-8 rounded-[32px] sm:rounded-[40px] space-y-4 sm:space-y-6">
               <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-xl sm:rounded-2xl flex items-center justify-center">
                 <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
               </div>
               <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">Mastery Course</h3>
               <p className="text-gray-400 text-xs leading-relaxed font-medium">To earn this badge, you must complete the prerequisite technical modules in our advanced academy.</p>
               <button 
                onClick={() => onGoToAcademy(badge.academyCourseId || 'c1')}
                className="w-full py-4 bg-white text-black rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-[11px] uppercase tracking-widest hover:bg-emerald-500 transition-all"
               >
                 Enter Academy
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

const BadgeDetailView: React.FC<{ badge: Badge; onBack: () => void }> = ({ badge, onBack }) => {
  const getIcon = () => {
    switch(badge.iconType) {
      case 'frontend': return <Code2 className="w-10 h-10 sm:w-12 sm:h-12 text-blue-500" />;
      case 'backend': return <Database className="w-10 h-10 sm:w-12 sm:h-12 text-purple-500" />;
      case 'event': return <Trophy className="w-10 h-10 sm:w-12 sm:h-12 text-amber-600" />;
      default: return <Award className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-500" />;
    }
  };

  const handleNativeShare = async () => {
    const shareData = {
      title: `Verified Achievement: ${badge.name}`,
      text: `I just got verified as ${badge.name} (${badge.achievement}) on NextHire Labs! Check out my proof-based profile.`,
      url: `https://nexthire.io/verify/${badge.id}`
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        alert("Verification link copied to clipboard!");
      } catch (err) {
        console.error("Clipboard error:", err);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-10 animate-in slide-in-from-right-4 duration-500 pb-20">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm group uppercase font-black tracking-widest px-1">
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Inventory
      </button>

      <div className="bg-[#111] border border-white/5 rounded-[32px] sm:rounded-[48px] p-8 sm:p-16 relative overflow-hidden shadow-2xl">
         <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Award className="w-48 h-48 sm:w-64 sm:h-64 text-emerald-500 rotate-12" />
         </div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8 sm:gap-12">
            <div className="w-24 h-24 sm:w-48 sm:h-48 rounded-[30px] sm:rounded-[40px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-2xl">
               {getIcon()}
            </div>
            
            <div className="flex-1 space-y-6 sm:space-y-8 text-center md:text-left">
               <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[9px] sm:text-[10px] font-black uppercase tracking-widest rounded-full mb-4 sm:mb-6">
                    <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Verified Achievement
                  </div>
                  <h1 className="text-3xl sm:text-6xl font-black text-white uppercase tracking-tighter leading-tight mb-3 sm:mb-4">{badge.name}</h1>
                  <p className="text-gray-400 text-base sm:text-lg font-medium leading-relaxed max-w-xl mx-auto md:mx-0">{badge.description}</p>
               </div>

               <div className="flex flex-wrap justify-center md:justify-start gap-6 sm:gap-10">
                  <div className="space-y-1 text-center md:text-left">
                     <p className="text-[9px] sm:text-[10px] font-black text-gray-600 uppercase tracking-widest">Global Ranking</p>
                     <p className="text-xl sm:text-2xl font-black text-emerald-500">{badge.achievement}</p>
                  </div>
                  <div className="w-px h-10 bg-white/5 hidden sm:block"></div>
                  <div className="space-y-1 text-center md:text-left">
                     <p className="text-[9px] sm:text-[10px] font-black text-gray-600 uppercase tracking-widest">Date Issued</p>
                     <p className="text-xl sm:text-2xl font-black text-white">{badge.verifiedAt.split(' ').slice(1).join(' ')}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
         <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <section className="bg-[#111] border border-white/5 p-6 sm:p-8 rounded-[32px] sm:rounded-[40px] space-y-4 sm:space-y-6">
               <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">Verification Meta</h3>
               <div className="space-y-3 sm:space-y-4">
                  <div className="p-4 sm:p-5 bg-white/[0.02] border border-white/5 rounded-2xl sm:rounded-3xl flex items-center justify-between group hover:border-emerald-500/30 transition-all">
                     <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/5 flex items-center justify-center"><Download className="w-4 h-4 text-emerald-500" /></div>
                        <div>
                           <p className="text-[10px] sm:text-xs font-bold text-white uppercase">Official Transcript</p>
                           <p className="text-[8px] sm:text-[9px] text-gray-500 font-bold uppercase tracking-widest">PDF • 1.2 MB</p>
                        </div>
                     </div>
                     <button className="text-[8px] sm:text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:underline">Download</button>
                  </div>
                  <div className="p-4 sm:p-5 bg-white/[0.02] border border-white/5 rounded-2xl sm:rounded-3xl flex items-center justify-between group hover:border-emerald-500/30 transition-all">
                     <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/5 flex items-center justify-center"><Globe className="w-4 h-4 text-emerald-500" /></div>
                        <div>
                           <p className="text-[10px] sm:text-xs font-bold text-white uppercase">Verification Link</p>
                           <p className="text-[8px] sm:text-[9px] text-gray-500 font-bold uppercase tracking-widest truncate max-w-[120px] sm:max-w-none">nexthire.io/verify/b-1</p>
                        </div>
                     </div>
                     <button className="text-[8px] sm:text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:underline">Copy</button>
                  </div>
               </div>
            </section>
         </div>

         <div className="space-y-6 sm:space-y-8">
            <div className="bg-gradient-to-br from-emerald-600/20 to-transparent border border-emerald-500/20 p-6 sm:p-8 rounded-[32px] sm:rounded-[40px] space-y-4 sm:space-y-6">
               <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">Broadcast Proof</h3>
               <p className="text-gray-500 text-xs leading-relaxed">Instantly share your verified ranking to all supported apps on your device.</p>
               <button 
                 onClick={handleNativeShare}
                 className="w-full flex items-center justify-center gap-2 p-4 sm:p-5 bg-emerald-500 text-black rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-[11px] uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10"
               >
                 <Share2 className="w-4 h-4" /> Share Proof
               </button>
               <div className="pt-2 sm:pt-4 flex items-center justify-center gap-6 opacity-50">
                  <Linkedin className="w-5 h-5 text-white" />
                  <Twitter className="w-5 h-5 text-white fill-current" />
                  <Globe className="w-5 h-5 text-white" />
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

const BadgeItem: React.FC<{ badge: any; onOpen: (b: any) => void; earned?: boolean }> = ({ badge, onOpen, earned = true }) => {
  const getIcon = () => {
    if (!earned) return <Star className="w-5 h-5 text-emerald-500" />;
    switch(badge.iconType) {
      case 'frontend': return <Code2 className="w-5 h-5 text-blue-500" />;
      case 'backend': return <Database className="w-5 h-5 text-purple-500" />;
      case 'event': return <Trophy className="w-5 h-5 text-amber-600" />;
      default: return <Award className="w-5 h-5 text-emerald-500" />;
    }
  };

  const getBg = () => {
    if (!earned) return 'bg-emerald-500/5';
    switch(badge.iconType) {
      case 'frontend': return 'bg-blue-500/10';
      case 'backend': return 'bg-purple-500/10';
      case 'event': return 'bg-amber-500/10';
      default: return 'bg-emerald-500/10';
    }
  };

  return (
    <div 
      onClick={() => onOpen(badge)}
      className={`bg-[#111] border rounded-[32px] p-6 sm:p-8 flex flex-col group hover:border-emerald-500/30 transition-all relative overflow-hidden cursor-pointer shadow-xl hover:-translate-y-1 duration-300 ${earned ? 'border-white/5' : 'border-dashed border-white/10 opacity-70 hover:opacity-100'}`}
    >
      <div className="flex justify-between items-start mb-6 sm:mb-8">
        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center ${getBg()} group-hover:scale-110 transition-transform shadow-lg shadow-black/40`}>
          {getIcon()}
        </div>
        <div className="flex flex-col items-end gap-1.5 sm:gap-2">
           <span className={`px-2.5 sm:px-3 py-1 text-[8px] sm:text-[9px] font-black uppercase tracking-widest rounded-full border shadow-lg ${earned ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10' : 'bg-white/5 text-gray-500 border-white/10'}`}>
            {earned ? badge.achievement : 'LOCKED'}
          </span>
          {earned && (
            <div className="flex items-center gap-1.5 text-gray-600">
              <Calendar className="w-3 h-3" />
              <span className="text-[8px] font-black uppercase tracking-widest">{badge.verifiedAt?.split(' ').slice(1).join(' ')}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="space-y-2 mb-6 sm:mb-8 flex-1">
        <h4 className="text-white font-black text-lg sm:text-xl leading-tight group-hover:text-emerald-500 transition-colors uppercase tracking-tight">{badge.name}</h4>
        <p className="text-gray-500 text-[11px] sm:text-xs font-medium leading-relaxed line-clamp-2">{earned ? badge.description : badge.req}</p>
      </div>

      <div className="pt-4 sm:pt-6 border-t border-white/5 flex items-center justify-between">
        <span className="text-[8px] sm:text-[9px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-2 group-hover:text-emerald-500 transition-colors">
          {earned ? 'View Detail Ledger' : 'View Requirements'} <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
};

const BadgesPage: React.FC<{ onGoToAcademyCourse?: (courseId: string) => void }> = ({ onGoToAcademyCourse }) => {
  const [selectedBadge, setSelectedBadge] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<'INVENTORY' | 'ROADMAP'>('ROADMAP');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedBadge]);

  if (selectedBadge) {
    if (viewMode === 'ROADMAP') {
       return (
        <AcquisitionView 
          badge={selectedBadge} 
          onBack={() => setSelectedBadge(null)} 
          onGoToAcademy={(id) => onGoToAcademyCourse?.(id)}
        />
       );
    }
    return <BadgeDetailView badge={selectedBadge} onBack={() => setSelectedBadge(null)} />;
  }

  return (
    <div className="space-y-6 sm:space-y-10 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight uppercase">Skill <span className="text-emerald-500">Center</span></h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-500 font-medium">Manage your verified proofs and upcoming milestones.</p>
        </div>
        
        <div className="flex bg-[#111] p-1 rounded-2xl border border-white/5 w-full sm:w-auto">
           <button 
             onClick={() => setViewMode('ROADMAP')}
             className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${viewMode === 'ROADMAP' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'text-gray-600 hover:text-white'}`}
           >
             Roadmap
           </button>
           <button 
             onClick={() => setViewMode('INVENTORY')}
             className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${viewMode === 'INVENTORY' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'text-gray-600 hover:text-white'}`}
           >
             Inventory
           </button>
        </div>
      </header>

      {viewMode === 'INVENTORY' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {MOCK_BADGES.map(badge => (
            <BadgeItem key={badge.id} badge={badge} onOpen={setSelectedBadge} />
          ))}
          <div 
            onClick={() => setViewMode('ROADMAP')}
            className="bg-[#111] border border-dashed border-white/10 rounded-[32px] p-8 flex flex-col items-center justify-center text-center opacity-60 group hover:opacity-100 hover:border-emerald-500/30 transition-all cursor-pointer min-h-[240px]"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center mb-6">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-emerald-500 transition-colors" />
            </div>
            <h4 className="text-gray-500 font-black text-sm uppercase tracking-widest mb-2">Grow Skills</h4>
            <p className="text-[10px] text-gray-600 font-medium leading-relaxed">Enter the Achievement Roadmap to earn new badges.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {EARNABLE_BADGES.map(badge => (
            <BadgeItem key={badge.id} badge={badge} onOpen={setSelectedBadge} earned={false} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BadgesPage;
