
import React from 'react';
import { 
  Mail, 
  MapPin, 
  Github, 
  Linkedin, 
  Edit3, 
  Globe,
  ExternalLink,
  Briefcase,
  Code2,
  Database,
  Trophy as TrophyIcon,
  Calendar,
  Award,
  ShieldCheck
} from 'lucide-react';
import { Badge } from '../types';

interface ProfilePageProps {
  onEdit?: () => void;
  isVerified?: boolean;
  readOnly?: boolean;
  stats: {
    completed: number;
    avgMastery: number;
    rank: string;
  };
  badges: Badge[];
}

const BadgeCard: React.FC<{ badge: Badge }> = ({ badge }) => {
  const getIcon = () => {
    switch(badge.iconType) {
      case 'frontend': return <Code2 className="w-5 h-5 text-blue-500" />;
      case 'backend': return <Database className="w-5 h-5 text-purple-500" />;
      case 'event': return <TrophyIcon className="w-5 h-5 text-amber-600" />;
      default: return <Code2 className="w-5 h-5" />;
    }
  };

  const getGlow = () => {
    switch(badge.iconType) {
      case 'frontend': return 'shadow-[0_0_20px_rgba(59,130,246,0.1)] border-blue-500/20';
      case 'backend': return 'shadow-[0_0_20px_rgba(168,85,247,0.1)] border-purple-500/20';
      case 'event': return 'shadow-[0_0_20px_rgba(245,158,11,0.1)] border-amber-500/20';
      default: return 'border-white/10';
    }
  };

  return (
    <div className={`bg-[#111] rounded-[32px] p-6 flex flex-col min-w-[280px] border relative overflow-hidden group transition-all hover:border-emerald-500/30 ${getGlow()}`}>
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
          {getIcon()}
        </div>
        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase tracking-widest rounded-full border border-emerald-500/10">
          {badge.achievement}
        </span>
      </div>
      
      <div className="space-y-1.5 mb-6">
        <h4 className="text-white font-black text-lg leading-tight uppercase tracking-tighter">{badge.name}</h4>
        <p className="text-gray-500 text-[11px] font-medium leading-relaxed">{badge.description}</p>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-gray-700" />
          <span className="text-[9px] text-gray-600 font-black uppercase tracking-widest">{badge.verifiedAt}</span>
        </div>
        <Award className="w-4 h-4 text-emerald-500/20 group-hover:text-emerald-500 transition-colors" />
      </div>
    </div>
  );
};

const ProfilePage: React.FC<ProfilePageProps> = ({ onEdit, isVerified, readOnly = false, stats, badges }) => {
  const profile = {
    name: 'Alex Johnson',
    title: 'Principal Systems Architect',
    bio: 'Passionate about building high-performance web applications and crafting beautiful user experiences. Building the future of verifiable compute at NextHire Labs.',
    location: 'San Francisco, CA',
    email: 'alex.j@example.com',
    github: 'github.com/alexj',
    linkedin: 'linkedin.com/in/alexj',
    website: 'alexjohnson.dev',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Rust', 'Node.js', 'GraphQL'],
    portfolio: [
      { name: 'DeFi Dashboard', url: 'https://demo.alexj.dev/defi', icon: Globe },
      { name: 'E-commerce API', url: 'https://github.com/alexj/api-core', icon: Github },
      { name: 'SaaS Landing Template', url: 'https://saas-ui.vercel.app', icon: ExternalLink }
    ]
  };

  return (
    <div className="space-y-8 sm:space-y-12 animate-in fade-in duration-500 pb-10 px-1 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tighter uppercase">Professional <span className="text-emerald-500">ID</span></h1>
          <p className="text-[11px] sm:text-xs text-gray-500 font-bold uppercase tracking-widest">
            {readOnly ? 'Verified Talent Profile' : 'Public identity and verification score.'}
          </p>
        </div>
        {!readOnly && (
          <button 
            onClick={onEdit}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black transition-all bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 hover:bg-emerald-500 hover:text-black text-[10px] uppercase tracking-widest"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Profile
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 text-center relative overflow-hidden group shadow-2xl">
            <div className="relative inline-block mb-6">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-emerald-600 to-green-400 p-1 relative">
                <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center text-3xl sm:text-4xl font-black text-emerald-500">
                  AJ
                </div>
                {isVerified && (
                  <div className="absolute top-2 right-2 p-1.5 bg-emerald-500 rounded-full border-4 border-[#111] shadow-2xl">
                    <ShieldCheck className="w-4 h-4 text-black" />
                  </div>
                )}
              </div>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-black text-white mb-1 uppercase tracking-tight flex items-center justify-center gap-2">
              {profile.name}
            </h2>
            <p className="text-emerald-500 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-8">{profile.title}</p>
            
            <div className="flex justify-center gap-4 border-t border-white/5 pt-8">
              <div className="text-center">
                <p className="text-lg font-black text-white">{stats.avgMastery}</p>
                <p className="text-[8px] text-gray-600 uppercase font-black tracking-widest mt-1">Mastery</p>
              </div>
              <div className="w-px h-8 bg-white/5"></div>
              <div className="text-center">
                <p className="text-lg font-black text-white">{stats.completed}</p>
                <p className="text-[8px] text-gray-600 uppercase font-black tracking-widest mt-1">Completed</p>
              </div>
              <div className="w-px h-8 bg-white/5"></div>
              <div className="text-center">
                <p className="text-lg font-black text-white">{stats.rank}</p>
                <p className="text-[8px] text-gray-600 uppercase font-black tracking-widest mt-1">Rank</p>
              </div>
            </div>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-[32px] p-6 sm:p-8 space-y-6">
            <h3 className="text-[9px] font-black text-gray-600 uppercase tracking-[0.3em] px-2">Secure Channels</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3.5 bg-white/5 rounded-2xl border border-transparent hover:border-emerald-500/20 transition-all group">
                <Mail className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] text-gray-300 truncate font-bold">{profile.email}</span>
              </div>
              <div className="flex items-center gap-3 p-3.5 bg-white/5 rounded-2xl border border-transparent hover:border-emerald-500/20 transition-all group">
                <Github className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] text-gray-300 font-bold">github.com/alexj</span>
              </div>
              <div className="flex items-center gap-3 p-3.5 bg-white/5 rounded-2xl border border-transparent hover:border-emerald-500/20 transition-all group">
                <Linkedin className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] text-gray-300 font-bold">linkedin.com/in/alexj</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#111] border border-white/5 rounded-[40px] p-6 sm:p-10">
            <h3 className="text-lg font-black text-white mb-4 uppercase tracking-tight">Biography</h3>
            <p className="text-gray-500 leading-relaxed text-xs sm:text-sm font-medium">
              {profile.bio}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <TrophyIcon className="w-4 h-4 text-emerald-500" />
                <h3 className="text-lg font-black text-white uppercase tracking-tight">Verified Proofs</h3>
              </div>
              {!readOnly && <button className="text-emerald-500 text-[10px] font-black uppercase tracking-widest hover:underline decoration-emerald-500/30 transition-all">Export All</button>}
            </div>
            
            <div className="flex overflow-x-auto gap-4 pb-4 custom-scrollbar scroll-smooth">
              {badges.map(badge => (
                <BadgeCard key={badge.id} badge={badge} />
              ))}
            </div>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-[40px] p-6 sm:p-10">
            <h3 className="text-lg font-black text-white mb-8 uppercase tracking-tight">Active Portfolio</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.portfolio.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-5 bg-white/[0.02] border border-white/5 rounded-[24px] flex items-center justify-between group hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-white group-hover:text-emerald-500 transition-colors uppercase tracking-tight">{item.name}</p>
                      <p className="text-[8px] text-gray-600 font-black uppercase tracking-widest mt-1">Live Asset</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-700 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
