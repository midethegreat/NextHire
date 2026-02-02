
import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Zap, 
  Trophy, 
  TrendingUp, 
  Plus, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  MessageSquare,
  BarChart3,
  Search,
  X,
  Github,
  Globe,
  Star,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  Calendar
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { ActivityChart } from '../components/DashboardCharts';
import { MOCK_CHALLENGES, MOCK_SUBMISSIONS, MOCK_HACKATHONS } from '../constants';
import { Submission } from '../types';

interface CompanyDashboardProps {
  onCreateChallenge: () => void;
  onViewTalent: () => void;
  onViewHackathons?: () => void;
  onViewChallenges: () => void;
}

const TALENT_CHART_DATA = [
  { name: 'Week 1', value: 120 },
  { name: 'Week 2', value: 250 },
  { name: 'Week 3', value: 180 },
  { name: 'Week 4', value: 340 },
];

const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ 
  onCreateChallenge, 
  onViewTalent,
  onViewHackathons,
  onViewChallenges
}) => {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [isGrading, setIsGrading] = useState(false);
  const [score, setScore] = useState(90);
  const [searchQuery, setSearchQuery] = useState('');

  const handleReviewSubmission = (sub: Submission) => {
    setSelectedSubmission(sub);
  };

  const submitGrade = () => {
    setIsGrading(true);
    setTimeout(() => {
      setIsGrading(false);
      setSelectedSubmission(null);
      alert("Performance audit dispatched to student.");
    }, 1500);
  };

  // Search Logic
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return { audits: MOCK_SUBMISSIONS, challenges: MOCK_CHALLENGES.slice(0, 2) };
    
    const query = searchQuery.toLowerCase();
    const filteredAudits = MOCK_SUBMISSIONS.filter(sub => 
      sub.studentName.toLowerCase().includes(query) || 
      sub.challengeTitle.toLowerCase().includes(query)
    );
    const filteredChallenges = MOCK_CHALLENGES.filter(ch => 
      ch.title.toLowerCase().includes(query) || 
      ch.tags.some(t => t.toLowerCase().includes(query))
    );

    return { audits: filteredAudits, challenges: filteredChallenges };
  }, [searchQuery]);

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">Console <span className="text-emerald-500">Overview</span></h1>
          <p className="text-sm md:text-base text-gray-500 font-medium">Hiring pipeline and challenge management for TechFlow Inc.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative group w-full sm:w-64">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
             <input 
               type="text" 
               placeholder="Search console..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-[#111] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-[10px] text-white outline-none focus:border-emerald-500/50 transition-all font-bold"
             />
          </div>
          <button 
            onClick={onCreateChallenge}
            className="w-full sm:w-auto bg-emerald-500 text-black px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/10"
          >
            <Plus className="w-4 h-4" /> Deploy Challenge
          </button>
        </div>
      </header>

      {/* Hiring Analytics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard label="Pipeline Active" value={42} icon={Users} trend="+12" trendUp />
        <StatCard label="Entry Quality" value="88%" icon={Trophy} />
        <div className="cursor-pointer" onClick={onViewChallenges}>
           <StatCard label="Live Units" value={3} icon={Zap} trend="Manage" trendUp />
        </div>
        <StatCard label="Cost Delta" value="-15%" icon={BarChart3} trend="Optimized" trendUp />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
        <div className="lg:col-span-2 space-y-10">
          {!searchQuery && (
            <section className="bg-[#111] border border-white/5 p-6 sm:p-10 rounded-[40px] shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-black text-white uppercase tracking-tight">Talent Acquisition Velocity</h2>
                <div className="bg-emerald-500/5 px-3 py-1 rounded-xl border border-emerald-500/10 text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                  Real-time Audit
                </div>
              </div>
              <ActivityChart data={TALENT_CHART_DATA} />
            </section>
          )}

          {/* Active Events Section */}
          {!searchQuery && (
            <div className="grid grid-cols-1 gap-6">
              <section className="bg-[#111] border border-white/5 p-8 rounded-[40px] shadow-2xl space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                        <Calendar className="text-emerald-500 w-4 h-4" /> Active Events
                    </h2>
                    <button onClick={onViewHackathons} className="text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:underline">Manage</button>
                  </div>
                  <div className="space-y-4">
                    {MOCK_HACKATHONS.slice(0, 1).map(hack => (
                      <div key={hack.id} onClick={onViewHackathons} className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-white/[0.04] transition-all">
                          <div>
                            <p className="text-[10px] font-black text-white uppercase truncate">{hack.title}</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase mt-1">128 Builders Registered</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-emerald-500/40" />
                      </div>
                    ))}
                  </div>
              </section>
            </div>
          )}

          <section>
            <div className="flex items-center justify-between mb-6 px-1">
              <h2 className="text-lg font-black text-white uppercase tracking-tight">
                {searchQuery ? `Search Results (${searchResults.audits.length})` : 'Pending Audits'}
              </h2>
              {!searchQuery && <button onClick={onViewChallenges} className="text-emerald-500 text-[10px] font-black uppercase tracking-widest hover:underline">Full Ledger</button>}
            </div>
            <div className="bg-[#111] border border-white/5 rounded-[32px] overflow-hidden shadow-2xl">
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <tbody className="divide-y divide-white/5">
                     {searchResults.audits.length > 0 ? searchResults.audits.map((sub) => (
                       <tr key={sub.id} className="group hover:bg-white/[0.02] transition-colors">
                         <td className="py-6 px-8">
                           <p className="font-black text-sm text-white group-hover:text-emerald-500 transition-colors uppercase tracking-tight">{sub.studentName}</p>
                           <p className="text-[10px] text-gray-500 mt-1 font-bold uppercase tracking-widest">{sub.challengeTitle}</p>
                         </td>
                         <td className="py-6">
                           <div className="flex items-center gap-2">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500/50" />
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Proof of Work Received</span>
                           </div>
                         </td>
                         <td className="py-6 text-right px-8">
                           <button 
                            onClick={() => handleReviewSubmission(sub)}
                            className="bg-white text-black px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-xl"
                           >
                            Audit entry
                           </button>
                         </td>
                       </tr>
                     )) : (
                       <tr>
                         <td colSpan={3} className="py-12 text-center text-gray-600 font-bold uppercase text-[10px]">No audit entries found</td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
            </div>
          </section>
        </div>

        <div className="space-y-10">
          <div className="bg-gradient-to-br from-emerald-600 to-green-500 p-8 rounded-[40px] relative overflow-hidden group shadow-2xl shadow-emerald-500/20">
             <ShieldCheck className="absolute -bottom-6 -right-6 w-32 h-32 text-black/10 group-hover:rotate-12 transition-transform duration-500" />
             <h3 className="text-xl font-black mb-3 text-black uppercase tracking-tighter">Verified Sourcing</h3>
             <p className="text-black/70 text-sm mb-8 leading-relaxed font-bold">Bypass generic resumes. Browse developers with proven scores in your specific tech stack.</p>
             <button 
               onClick={onViewTalent}
               className="w-full bg-black text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-2xl"
             >
               <Search className="w-4 h-4" /> Open Talent Pool
             </button>
          </div>

          <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-black text-white uppercase tracking-tighter">
                {searchQuery ? 'Matching Arena' : 'Live Arena'}
              </h2>
              <button onClick={onViewChallenges} className="text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:text-emerald-400">Manage</button>
            </div>
            <div className="space-y-4">
              {searchResults.challenges.length > 0 ? searchResults.challenges.map((ch) => (
                <div key={ch.id} onClick={onViewChallenges} className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-emerald-500/30 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[8px] font-black uppercase tracking-widest rounded-lg border border-emerald-500/20">
                      <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div> ACTIVE
                    </span>
                    <span className="text-[10px] font-black text-white">${ch.reward}</span>
                  </div>
                  <h3 className="text-sm font-black text-gray-300 mb-2 group-hover:text-emerald-500 transition-colors uppercase tracking-tight line-clamp-1">{ch.title}</h3>
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-2 text-[9px] text-gray-600 font-bold uppercase tracking-widest">
                      <Users className="w-3.5 h-3.5" /> 14 AUDITS
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-800 group-hover:text-emerald-500 transition-all" />
                  </div>
                </div>
              )) : (
                <div className="p-10 text-center text-gray-700 font-bold uppercase text-[9px]">No matching missions</div>
              )}
            </div>
            {!searchQuery && (
              <button 
                onClick={onCreateChallenge}
                className="w-full mt-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest hover:bg-white/10 transition-all text-gray-400 hover:text-white"
              >
                Post New Mission
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Submission Review Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setSelectedSubmission(null)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[48px] w-full max-w-2xl p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelectedSubmission(null)} className="absolute top-10 right-10 text-gray-500 hover:text-white transition-colors p-2">
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-6 mb-12">
              <div className="w-16 h-16 bg-emerald-500 text-black rounded-3xl flex items-center justify-center text-2xl font-black shadow-xl shadow-emerald-500/20">
                {selectedSubmission.studentName[0]}
              </div>
              <div>
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter">{selectedSubmission.studentName}</h3>
                <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">{selectedSubmission.challengeTitle}</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-3xl hover:border-emerald-500/40 transition-all group">
                   <div className="flex items-center gap-4">
                     <Github className="w-6 h-6 text-gray-500 group-hover:text-white transition-colors" />
                     <span className="text-xs font-black text-white uppercase tracking-widest">Source Code</span>
                   </div>
                   <ExternalLink className="w-4 h-4 text-gray-700" />
                </a>
                <a href="#" className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-3xl hover:border-emerald-500/40 transition-all group">
                   <div className="flex items-center gap-4">
                     <Globe className="w-6 h-6 text-gray-500 group-hover:text-white transition-colors" />
                     <span className="text-xs font-black text-white uppercase tracking-widest">Live Preview</span>
                   </div>
                   <ExternalLink className="w-4 h-4 text-gray-700" />
                </a>
              </div>

              <div className="p-8 bg-white/[0.01] border border-white/5 rounded-[32px] space-y-4">
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-2">Architectural Logic</h4>
                <p className="text-gray-400 text-sm leading-relaxed font-medium italic">
                  "Implemented a custom hook pattern to manage the dashboard state with optimistic updates. The charts are optimized for 60fps rendering using memoization..."
                </p>
              </div>

              <div className="pt-8 border-t border-white/5">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <h4 className="text-lg font-black text-white uppercase tracking-tighter">Performance Audit</h4>
                    <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Grade this solution based on output quality.</p>
                  </div>
                  <div className="text-right">
                    <span className="text-4xl font-black text-emerald-500">{score}%</span>
                    <p className="text-[8px] text-gray-700 font-black uppercase tracking-widest mt-1">Global Mastery Score</p>
                  </div>
                </div>
                
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={score}
                  onChange={(e) => setScore(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-emerald-500 mb-10"
                />

                <div className="flex gap-4">
                   <button 
                    onClick={() => setSelectedSubmission(null)}
                    className="flex-1 py-5 rounded-2xl bg-white/5 text-gray-500 font-black uppercase tracking-widest text-[11px] hover:bg-white/10 transition-all"
                   >
                     Defer Audit
                   </button>
                   <button 
                    onClick={submitGrade}
                    disabled={isGrading}
                    className="flex-[2] py-5 rounded-2xl bg-emerald-500 text-black font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
                   >
                     {isGrading ? <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div> : <>Approve & Extend Offer <ArrowRight className="w-4 h-4" /></>}
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDashboard;
