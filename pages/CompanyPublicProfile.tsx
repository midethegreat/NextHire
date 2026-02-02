
import React from 'react';
import { 
  Building2, 
  Globe, 
  MapPin, 
  ShieldCheck, 
  ArrowLeft, 
  Users, 
  Trophy, 
  Calendar,
  ChevronRight,
  Code2,
  ExternalLink
} from 'lucide-react';
import { MOCK_CHALLENGES } from '../constants';

interface CompanyPublicProfileProps {
  companyId: string;
  onBack: () => void;
  onSelectChallenge: (id: string) => void;
}

const CompanyPublicProfile: React.FC<CompanyPublicProfileProps> = ({ companyId, onBack, onSelectChallenge }) => {
  // Mock data for the specific company
  const company = {
    name: 'TechFlow Inc.',
    logo: 'TF',
    industry: 'Cloud Infrastructure & SaaS',
    location: 'Lagos, Nigeria (Hybrid)',
    website: 'https://techflow.io',
    description: 'TechFlow is pioneering next-generation distributed systems. We believe in high-autonomy, high-impact engineering where proof of skill outweighs traditional credentials.',
    mission: 'To build the most resilient cloud backbone for emerging markets.',
    size: '51-200 Employees',
    techStack: ['Rust', 'Go', 'Kubernetes', 'React', 'PostgreSQL', 'Vite'],
    hiringStats: {
      totalHired: 24,
      avgScore: 91,
      lastHired: '2 days ago'
    }
  };

  const companyChallenges = MOCK_CHALLENGES.filter(c => c.companyName === company.name);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Explore
      </button>

      {/* Header Section */}
      <div className="bg-[#111] border border-white/5 rounded-[48px] p-8 md:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Building2 className="w-64 h-64 text-emerald-500" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-[40px] bg-gradient-to-tr from-emerald-600 to-green-400 p-1 shrink-0 shadow-2xl shadow-emerald-500/10">
            <div className="w-full h-full rounded-[38px] bg-[#0a0a0a] flex items-center justify-center text-4xl sm:text-5xl font-black text-emerald-500">
              {company.logo}
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-5xl font-black text-white">{company.name}</h1>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Verified Partner</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-y-3 gap-x-6">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                <Building2 className="w-4 h-4 text-emerald-500" /> {company.industry}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-emerald-500" /> {company.location}
              </div>
              <a href={company.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase tracking-widest hover:underline">
                <Globe className="w-4 h-4" /> Visit Website <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* About Section */}
          <section className="bg-[#111] border border-white/5 p-8 sm:p-10 rounded-[40px] space-y-8">
            <div>
              <h3 className="text-xl font-black text-white mb-4">About the Company</h3>
              <p className="text-gray-400 leading-relaxed text-base font-medium">
                {company.description}
              </p>
            </div>
            
            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
              <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] mb-3">Our Mission</h4>
              <p className="text-white text-lg font-bold italic leading-relaxed">"{company.mission}"</p>
            </div>

            <div>
              <h3 className="text-xl font-black text-white mb-6">Preferred Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {company.techStack.map(tag => (
                  <span key={tag} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-2xl text-[11px] text-gray-400 font-black flex items-center gap-2">
                    <Code2 className="w-3 h-3 text-emerald-500" /> {tag}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Active Challenges Grid */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-white">Active <span className="text-emerald-500">Challenges</span></h3>
              <span className="bg-emerald-500/10 text-emerald-500 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-emerald-500/10">
                {companyChallenges.length} Open Tasks
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {companyChallenges.map(ch => (
                <div 
                  key={ch.id}
                  onClick={() => onSelectChallenge(ch.id)}
                  className="bg-[#111] border border-white/5 rounded-[32px] p-6 hover:border-emerald-500/30 transition-all cursor-pointer group"
                >
                  <div className="flex justify-end mb-4">
                    <span className="text-emerald-500 font-black text-lg">${ch.reward}</span>
                  </div>
                  <h4 className="text-white font-black group-hover:text-emerald-500 transition-colors mb-2">{ch.title}</h4>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-1.5">
                       <Users className="w-3 h-3" /> 24 Applied
                    </span>
                    <ChevronRight className="w-4 h-4 text-emerald-500" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-8">
          <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] space-y-8">
            <h3 className="text-lg font-black text-white flex items-center gap-3">
              <Trophy className="w-5 h-5 text-emerald-500" /> Hiring Metrics
            </h3>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                    <Users className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Talent Hired</span>
                </div>
                <span className="text-lg font-black text-white">{company.hiringStats.totalHired}</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Avg Mastery</span>
                </div>
                <span className="text-lg font-black text-white">{company.hiringStats.avgScore}%</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Last Activity</span>
                </div>
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{company.hiringStats.lastHired}</span>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5">
              <p className="text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] mb-2">Company Size</p>
              <p className="text-sm font-black text-white uppercase tracking-widest">{company.size}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/10 p-8 rounded-[40px]">
             <ShieldCheck className="w-10 h-10 text-emerald-500 mb-6" />
             <h3 className="text-lg font-black mb-3 text-white">Direct Access</h3>
             <p className="text-gray-500 text-xs leading-relaxed">Top performers on this company's challenges often receive interview requests within 48 hours of verification.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyPublicProfile;
