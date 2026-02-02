
import React, { useState } from 'react';
import { Search, Filter, Trophy, MessageSquare, CheckCircle2, XCircle, Briefcase, ShieldCheck, Code2, Database } from 'lucide-react';
import { MOCK_BADGES } from '../constants';

const MOCK_TALENT = [
  { id: 't1', name: 'Alex Johnson', score: 94, skills: ['React', 'TypeScript', 'Rust'], badges: ['b-1', 'b-3'], title: 'Senior Frontend Engineer' },
  { id: 't2', name: 'Sarah Chen', score: 91, skills: ['AI', 'Python', 'PyTorch'], badges: ['b-2'], title: 'ML Researcher' },
  { id: 't3', name: 'Marcus Aurelius', score: 88, skills: ['Solidity', 'Web3', 'Go'], badges: ['b-1'], title: 'Smart Contract Dev' },
  { id: 't4', name: 'Elena Rodriguez', score: 96, skills: ['Next.js', 'Framer Motion', 'Tailwind'], badges: ['b-1', 'b-2', 'b-3'], title: 'Lead Product Engineer' },
  { id: 't5', name: 'David Kim', score: 85, skills: ['Node.js', 'PostgreSQL', 'Docker'], badges: ['b-3'], title: 'Backend Architect' },
  { id: 't6', name: 'Zoe Walters', score: 92, skills: ['Vue.js', 'Vite', 'CSS'], badges: ['b-1'], title: 'Frontend Specialist' },
];

interface TalentPoolPageProps {
  onMessage?: () => void;
  onViewStudentProfile?: (id: string) => void;
}

const TalentPoolPage: React.FC<TalentPoolPageProps> = ({ onMessage, onViewStudentProfile }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hiringTalent, setHiringTalent] = useState<any | null>(null);
  const [hiringStep, setHiringStep] = useState<'CONFIRM' | 'SUCCESS'>('CONFIRM');

  const filteredTalent = MOCK_TALENT.filter(talent => 
    talent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    talent.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
    talent.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleHire = (talent: any) => {
    setHiringTalent(talent);
    setHiringStep('CONFIRM');
  };

  const confirmHire = () => {
    setHiringStep('SUCCESS');
  };

  const getBadgeIcon = (iconType?: string) => {
    switch(iconType) {
      case 'frontend': return <Code2 className="w-4 h-4 text-blue-500" />;
      case 'backend': return <Database className="w-4 h-4 text-purple-500" />;
      case 'event': return <Trophy className="w-4 h-4 text-amber-600" />;
      default: return <Code2 className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-white">Talent <span className="text-emerald-500">Pool</span></h1>
          <p className="text-gray-500">Discover and hire top-tier developers based on verified performance.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="bg-[#111] border border-white/10 rounded-2xl px-4 py-2 flex items-center gap-3 w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by skill or name..." 
              className="bg-transparent border-none text-sm text-white focus:ring-0 w-full outline-none font-bold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-white/5 border border-white/10 p-3 rounded-2xl text-gray-400 hover:text-white transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTalent.length > 0 ? filteredTalent.map((talent) => (
          <div key={talent.id} className="bg-[#111] border border-white/5 rounded-[32px] p-6 group hover:border-emerald-500/30 transition-all flex flex-col h-full shadow-2xl">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center font-black text-black text-xl shadow-lg">
                  {talent.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-white group-hover:text-emerald-500 transition-colors">{talent.name}</h3>
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  </div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{talent.title}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-black text-emerald-500">{talent.score}</p>
                <p className="text-[8px] text-gray-600 font-black uppercase tracking-widest">Mastery</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {talent.skills.map(skill => (
                <span key={skill} className="px-2.5 py-1 bg-white/5 border border-white/5 rounded-lg text-[10px] text-gray-400 font-bold">
                  {skill}
                </span>
              ))}
            </div>

            <div className="mb-8">
              <p className="text-[9px] font-bold text-gray-600 uppercase tracking-[0.2em] mb-3">Verified Badges</p>
              <div className="flex gap-2">
                {talent.badges.map(badgeId => {
                  const badge = MOCK_BADGES.find(b => b.id === badgeId);
                  return (
                    <div key={badgeId} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm border border-white/5 hover:border-emerald-500/30 transition-all cursor-help" title={badge?.name}>
                      {getBadgeIcon(badge?.iconType)}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-6 border-t border-white/5">
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => onViewStudentProfile?.(talent.id)}
                  className="py-3 rounded-xl bg-white/5 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                >
                  View Profile
                </button>
                <button 
                  onClick={onMessage}
                  className="py-3 rounded-xl border border-emerald-500/30 text-emerald-500 text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500/10 transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Message
                </button>
              </div>
              <button 
                onClick={() => handleHire(talent)}
                className="w-full py-4 rounded-xl bg-emerald-500 text-black text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
              >
                Hire {talent.name.split(' ')[0]}
              </button>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-20 text-center">
            <Briefcase className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 font-black uppercase tracking-widest text-sm">No talent matches your search</p>
          </div>
        )}
      </div>

      {/* Hiring Confirmation Modal */}
      {hiringTalent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setHiringTalent(null)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-lg p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl">
            <button onClick={() => setHiringTalent(null)} className="absolute top-8 right-8 p-2 text-gray-600 hover:text-white transition-colors">
              <XCircle className="w-6 h-6" />
            </button>

            {hiringStep === 'CONFIRM' ? (
              <div className="space-y-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <Briefcase className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-black text-white">Hire {hiringTalent.name}?</h3>
                  <p className="text-gray-500 text-sm mt-2">Initiate an official hiring contract on NextHire Labs.</p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Talent Rank</span>
                    <span className="text-sm font-black text-emerald-500">Top {(100 - hiringTalent.score).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Platform Fee</span>
                    <span className="text-sm font-bold text-white">₦25,000.00</span>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-[9px] text-gray-500 uppercase font-black mb-1">Contract Milestone Escrow</p>
                    <p className="text-lg font-black text-white">₦450,000.00</p>
                  </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-2xl flex items-start gap-3">
                   <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                   <p className="text-[10px] text-emerald-200/70 leading-relaxed font-medium">Funds are securely locked in NDIC-compliant escrow until milestone approval.</p>
                </div>

                <button 
                  onClick={confirmHire}
                  className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-500/20"
                >
                  Confirm & Extend Offer
                </button>
              </div>
            ) : (
              <div className="text-center space-y-8 animate-in fade-in duration-500">
                <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
                   <CheckCircle2 className="w-12 h-12 text-emerald-500 animate-in zoom-in-50 duration-300" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white">Offer Dispatched</h3>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed px-4">
                    The contract invitation has been sent to <b>{hiringTalent.name}</b>. You will be notified via email when they accept.
                  </p>
                </div>
                <button 
                  onClick={() => setHiringTalent(null)}
                  className="w-full bg-white/5 border border-white/10 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/10"
                >
                  Return to Talent Pool
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TalentPoolPage;
