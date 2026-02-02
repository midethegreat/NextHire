
import React from 'react';
import { 
  ArrowLeft, 
  Github, 
  Linkedin, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Trophy, 
  MapPin, 
  Award, 
  Code2, 
  Database, 
  Mail,
  ChevronRight,
  Sparkles,
  Layers,
  Fingerprint
} from 'lucide-react';
import { MOCK_BADGES } from '../constants';

interface PublicTalentCardProps {
  id: string;
  onBack: () => void;
  onHire: () => void;
}

const PublicTalentCard: React.FC<PublicTalentCardProps> = ({ id, onBack, onHire }) => {
  // Mock detailed talent data
  const talent = {
    name: 'Alex Johnson',
    handle: '@alex_codes',
    title: 'Principal Systems Architect',
    bio: 'Pioneering low-latency infrastructure. Top 1% in Rust & Distributed Systems at NextHire Labs. Building the future of verifiable compute.',
    location: 'Lagos, NG',
    score: 94,
    rank: '#42 Global',
    stats: {
      audits: 12,
      impact: '1.2M+',
      reliability: '99.9%'
    },
    skills: ['Rust', 'Cairo', 'Node.js', 'PostgreSQL', 'Web3'],
    badges: ['b-1', 'b-2']
  };

  return (
    <div className="fixed inset-0 z-[150] bg-black animate-in slide-in-from-right-10 duration-500 overflow-hidden flex justify-center">
      <div className="w-full max-w-md h-full bg-[#0a0a0a] flex flex-col relative shadow-[0_0_100px_rgba(16,185,129,0.1)] border-x border-white/5">
        
        {/* Header/Status Bar Area */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-emerald-500/20 to-transparent pointer-events-none z-0"></div>
        
        <header className="p-6 flex items-center justify-between relative z-10 shrink-0">
          <button onClick={onBack} className="w-12 h-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-emerald-500 hover:text-black transition-all group">
            <ArrowLeft className="w-5 h-5 group-active:-translate-x-1 transition-transform" />
          </button>
          <div className="px-4 py-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
             <ShieldCheck className="w-4 h-4 text-emerald-500" />
             <span className="text-[10px] font-black uppercase tracking-widest text-white">Verified ID</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-32 space-y-8 relative">
           
           {/* Profile Identity */}
           <div className="text-center pt-4">
              <div className="relative inline-block mb-6">
                 <div className="w-32 h-32 rounded-[40px] bg-gradient-to-tr from-emerald-600 to-green-400 p-1 shadow-[0_20px_50px_rgba(16,185,129,0.3)]">
                    <div className="w-full h-full rounded-[38px] bg-[#0a0a0a] flex items-center justify-center text-4xl font-black text-emerald-500 border border-white/5">
                       AJ
                    </div>
                 </div>
                 <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-black p-2 rounded-xl border-4 border-[#0a0a0a] shadow-2xl">
                    <Zap className="w-4 h-4 fill-current" />
                 </div>
              </div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-1">{talent.name}</h2>
              <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mb-4">{talent.title}</p>
              
              <div className="flex justify-center gap-6">
                 <div className="text-center">
                    <p className="text-lg font-black text-white">{talent.score}%</p>
                    <p className="text-[8px] text-gray-600 font-black uppercase tracking-widest">Mastery</p>
                 </div>
                 <div className="w-px h-8 bg-white/5"></div>
                 <div className="text-center">
                    <p className="text-lg font-black text-white">{talent.rank}</p>
                    <p className="text-[8px] text-gray-600 font-black uppercase tracking-widest">NextHire Rank</p>
                 </div>
              </div>
           </div>

           {/* Quick Actions Card */}
           <div className="grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-emerald-500/50 transition-all group">
                 <Github className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                 <span className="text-[8px] font-black text-gray-600 uppercase">Code</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-emerald-500/50 transition-all group">
                 <Linkedin className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                 <span className="text-[8px] font-black text-gray-600 uppercase">Profile</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-emerald-500/50 transition-all group">
                 <Globe className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                 <span className="text-[8px] font-black text-gray-600 uppercase">Web</span>
              </button>
           </div>

           {/* Verified Proofs Section */}
           <section className="space-y-4">
              <div className="flex items-center justify-between px-1">
                 <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Verified Assets</h3>
                 <Sparkles className="w-4 h-4 text-emerald-500/40" />
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                 {MOCK_BADGES.map((badge, idx) => (
                   <div key={badge.id} className="min-w-[160px] bg-[#111] border border-white/5 p-5 rounded-[32px] space-y-3 shadow-xl">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                         {idx === 0 ? <Code2 className="w-5 h-5" /> : <Database className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-[11px] font-black text-white uppercase tracking-tight line-clamp-1">{badge.name}</p>
                        <p className="text-[8px] text-emerald-500/60 font-black uppercase mt-1">Verified Proof</p>
                      </div>
                   </div>
                 ))}
              </div>
           </section>

           {/* Metrics Grid */}
           <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-white/[0.02] border border-white/5 rounded-[32px]">
                 <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Audits Passed</p>
                 <p className="text-xl font-black text-white uppercase">{talent.stats.audits}</p>
              </div>
              <div className="p-6 bg-white/[0.02] border border-white/5 rounded-[32px]">
                 <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Reliability Score</p>
                 <p className="text-xl font-black text-white uppercase">{talent.stats.reliability}</p>
              </div>
           </div>

           {/* Biography */}
           <section className="space-y-4">
              <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] px-1">Executive Summary</h3>
              <div className="p-6 bg-[#111] border border-white/10 rounded-[32px]">
                 <p className="text-sm text-gray-400 leading-relaxed font-medium">
                    {talent.bio}
                 </p>
              </div>
           </section>

           {/* Skill Cloud */}
           <div className="flex flex-wrap gap-2 pt-2">
              {talent.skills.map(skill => (
                <span key={skill} className="px-4 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                  {skill}
                </span>
              ))}
           </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black to-transparent z-20">
           <button 
             onClick={onHire}
             className="w-full bg-emerald-500 text-black py-5 rounded-[28px] font-black uppercase tracking-[0.2em] text-xs shadow-[0_20px_50px_rgba(16,185,129,0.3)] hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 active:scale-95"
           >
              Extend Contract Invite <ChevronRight className="w-4 h-4" />
           </button>
        </div>
      </div>
    </div>
  );
};

export default PublicTalentCard;
