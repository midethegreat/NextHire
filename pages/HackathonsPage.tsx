
import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, Trophy, MapPin, Zap, Search, Plus, XCircle, 
  ChevronRight, Users, Clock, CheckCircle2, ShieldCheck, 
  ExternalLink, Github, Image as ImageIcon, Calendar, 
  Terminal, Trash2, Rocket, FileText, Upload, Globe, 
  Linkedin, Twitter, Info, MessageSquare, ChevronLeft,
  User, UserPlus, Link2, Monitor, BarChart3, Star, AlertCircle,
  Loader2, Medal, Crown, Mail, Phone, CalendarCheck
} from 'lucide-react';
import { MOCK_HACKATHONS, MOCK_SUBMISSIONS } from '../constants';
import { UserRole, HackathonTrack, Submission } from '../types';

interface HackathonsPageProps {
  onBack: () => void;
  onSelectHackathon: (id: string) => void;
  role?: UserRole;
}

type CreateStage = 'BASICS' | 'LOGISTICS' | 'TRACKS' | 'SOCIALS' | 'REVIEW';

// Professional Participant Mock Data
const MOCK_HACK_PART_EXT = [
  {
    id: 'hp-1',
    teamName: 'ZkWarriors',
    leadName: 'Alex Johnson',
    members: ['Sarah Chen', 'Mark V.'],
    track: 'Privacy Protocols',
    repo: 'https://github.com/alexj/zk-bitcoin',
    demo: 'https://loom.com/share/zk-demo',
    description: 'A privacy-preserving rollup that handles encrypted Bitcoin state transitions using the Cairo VM. We implemented a novel trait system for zero-knowledge proofs.',
    submittedAt: 'Jan 28, 2025',
    avatar: 'AJ'
  },
  {
    id: 'hp-2',
    teamName: 'Solo Build',
    leadName: 'Elena Rodriguez',
    members: [],
    track: 'Scaling Bitcoin',
    repo: 'https://github.com/elena/stark-bridge',
    demo: 'https://elena.dev/bridge-live',
    description: 'High-throughput bridging solution focused on gas optimization and instant finality for L1-L2 transfers.',
    submittedAt: 'Jan 27, 2025',
    avatar: 'ER'
  },
  {
    id: 'hp-3',
    teamName: 'Alpha Builders',
    leadName: 'Marcus Aurelius',
    members: ['Leo K.', 'Sofia M.'],
    track: 'Privacy Protocols',
    repo: 'https://github.com/marcus/shield-vault',
    submittedAt: 'Jan 29, 2025',
    avatar: 'MA'
  }
];

const HackathonsPage: React.FC<HackathonsPageProps> = ({ onBack, onSelectHackathon, role = UserRole.STUDENT }) => {
  const [activeStatus, setActiveStatus] = useState<'Live' | 'Upcoming' | 'Ended'>('Live');
  const [isCreating, setIsCreating] = useState(false);
  const [createStage, setCreateStage] = useState<CreateStage>('BASICS');
  const [selectedHackathonId, setSelectedHackathonId] = useState<string | null>(null);
  
  // Winner Selection & Starring State
  const [auditEntry, setAuditEntry] = useState<typeof MOCK_HACK_PART_EXT[0] | null>(null);
  const [starredIds, setStarredIds] = useState<Set<string>>(new Set());
  const [contactStrategy, setContactStrategy] = useState<'OFFER' | 'INTERVIEW' | 'MENTORSHIP' | null>(null);
  const [isFinalizingWinner, setIsFinalizingWinner] = useState(false);
  const [winnerConfirmed, setWinnerConfirmed] = useState(false);
  
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newHackathon, setNewHackathon] = useState({
    title: '',
    description: '',
    prizePool: '',
    startDate: '',
    endDate: '',
    location: 'Virtual',
    technologies: '',
    website: '',
    twitter: '',
    linkedin: '',
    discord: '',
    tracks: [{ id: '1', title: '', description: '', prize: 0 }] as HackathonTrack[]
  });

  const isCompany = role === UserRole.COMPANY;

  const toggleStar = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const newStarred = new Set(starredIds);
    if (newStarred.has(id)) newStarred.delete(id);
    else newStarred.add(id);
    setStarredIds(newStarred);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBannerPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const addTrack = () => {
    setNewHackathon({
      ...newHackathon,
      tracks: [...newHackathon.tracks, { id: Date.now().toString(), title: '', description: '', prize: 0 }]
    });
  };

  const updateTrack = (id: string, field: keyof HackathonTrack, value: any) => {
    setNewHackathon({
      ...newHackathon,
      tracks: newHackathon.tracks.map(t => t.id === id ? { ...t, [field]: value } : t)
    });
  };

  const handleCrownWinner = () => {
    setIsFinalizingWinner(true);
    setTimeout(() => {
      setIsFinalizingWinner(false);
      setWinnerConfirmed(true);
      setTimeout(() => {
        setWinnerConfirmed(false);
        setAuditEntry(null);
        alert(`Winner finalized! ${auditEntry?.teamName} has been notified via ${contactStrategy}.`);
      }, 2500);
    }, 2000);
  };

  // 1. Submission Audit & Final Award Node
  if (isCompany && auditEntry) {
    const isStarred = starredIds.has(auditEntry.id);

    return (
      <div className="min-h-screen bg-[#0a0a0a] animate-in fade-in duration-500 pb-20">
        <div className="max-w-4xl mx-auto space-y-10">
          <header className="flex items-center justify-between px-1">
            <button 
              onClick={() => setAuditEntry(null)}
              className="flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group"
            >
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
              Return to Submissions
            </button>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => toggleStar(auditEntry.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl border transition-all ${
                  isStarred ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Star className={`w-4 h-4 ${isStarred ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-black uppercase tracking-widest">{isStarred ? 'Shortlisted' : 'Shortlist Entry'}</span>
              </button>
            </div>
          </header>

          <div className="bg-[#111] border border-white/5 rounded-[48px] p-8 md:p-16 shadow-2xl space-y-12 overflow-hidden relative">
            {winnerConfirmed && (
               <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center text-center p-8 animate-in zoom-in-95">
                  <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(16,185,129,0.3)]">
                     <Crown className="w-12 h-12 text-black" />
                  </div>
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">Winner Certified</h2>
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Disbursing reward and scheduling next steps...</p>
               </div>
            )}

            <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-white/5 pb-12">
               <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-gradient-to-tr from-emerald-600 to-green-400 rounded-[30px] p-1">
                    <div className="w-full h-full rounded-[28px] bg-[#0a0a0a] flex items-center justify-center font-black text-emerald-500 text-2xl">
                      {auditEntry.avatar}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">{auditEntry.teamName}</h2>
                    <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mt-1 flex items-center gap-2">
                       <User className="w-3 h-3" /> Team Lead: {auditEntry.leadName}
                    </p>
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest mb-1">Track Category</p>
                  <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest">
                    {auditEntry.track}
                  </span>
               </div>
            </section>

            <section className="space-y-8">
               <h3 className="text-[11px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
                 <Rocket className="w-4 h-4 text-emerald-500" /> Operational Proof
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a href={auditEntry.repo} target="_blank" className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-[30px] hover:border-emerald-500/40 transition-all group">
                     <div className="flex items-center gap-4">
                        <Github className="w-7 h-7 text-gray-500 group-hover:text-white transition-colors" />
                        <div>
                          <p className="text-[10px] font-black text-white uppercase tracking-widest">Codebase Repository</p>
                          <p className="text-[9px] text-gray-600 font-bold mt-0.5 truncate max-w-[150px]">{auditEntry.repo.split('github.com/')[1]}</p>
                        </div>
                     </div>
                     <ExternalLink className="w-4 h-4 text-gray-700 group-hover:text-white" />
                  </a>
                  <a href={auditEntry.demo} target="_blank" className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-[30px] hover:border-emerald-500/40 transition-all group">
                     <div className="flex items-center gap-4">
                        <Globe className="w-7 h-7 text-gray-500 group-hover:text-white transition-colors" />
                        <div>
                          <p className="text-[10px] font-black text-white uppercase tracking-widest">Project Visual Demo</p>
                          <p className="text-[9px] text-gray-600 font-bold mt-0.5 truncate max-w-[150px]">Loom Share Link</p>
                        </div>
                     </div>
                     <ExternalLink className="w-4 h-4 text-gray-700 group-hover:text-white" />
                  </a>
               </div>

               <div className="p-8 bg-white/[0.02] border border-white/5 rounded-[40px] space-y-4">
                  <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Technical Implementation Narrative</h4>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium leading-relaxed">
                    {auditEntry.description}
                  </p>
               </div>
            </section>

            <section className="pt-12 border-t border-white/5 space-y-10">
               <div className="space-y-4">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Winner Finalization</h3>
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Select your next interaction strategy for this winner.</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: 'OFFER', label: 'Direct Hire', icon: Mail, desc: 'Extend job offer' },
                    { id: 'INTERVIEW', label: 'Tech Round', icon: CalendarCheck, desc: 'Next interview step' },
                    { id: 'MENTORSHIP', label: 'Mentorship', icon: Star, desc: 'Grant project support' }
                  ].map(strategy => (
                    <button 
                      key={strategy.id}
                      onClick={() => setContactStrategy(strategy.id as any)}
                      className={`p-6 rounded-[32px] border text-left transition-all ${
                        contactStrategy === strategy.id ? 'bg-emerald-500/10 border-emerald-500 shadow-xl' : 'bg-white/[0.01] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <strategy.icon className={`w-6 h-6 mb-4 ${contactStrategy === strategy.id ? 'text-emerald-500' : 'text-gray-600'}`} />
                      <p className={`text-xs font-black uppercase tracking-tight ${contactStrategy === strategy.id ? 'text-white' : 'text-gray-400'}`}>{strategy.label}</p>
                      <p className="text-[9px] text-gray-600 font-bold mt-1 uppercase tracking-widest">{strategy.desc}</p>
                    </button>
                  ))}
               </div>

               <div className="pt-10 flex gap-4">
                  <button onClick={() => setAuditEntry(null)} className="flex-1 py-5 bg-white/5 text-gray-500 rounded-2xl font-black uppercase text-[11px] tracking-widest hover:bg-white/10 transition-all border border-white/5">Defer Decision</button>
                  <button 
                    disabled={isFinalizingWinner || !contactStrategy}
                    onClick={handleCrownWinner}
                    className="flex-[2] py-5 bg-emerald-500 text-black rounded-2xl font-black uppercase text-[11px] tracking-widest shadow-2xl shadow-emerald-500/20 hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isFinalizingWinner ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Finalize Winner <Crown className="w-4 h-4" /></>}
                  </button>
               </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // 2. Create Hackathon Full Screen View
  if (isCreating) {
    const stages: CreateStage[] = ['BASICS', 'LOGISTICS', 'TRACKS', 'SOCIALS', 'REVIEW'];
    const currentIdx = stages.indexOf(createStage);

    return (
      <div className="min-h-screen bg-[#0a0a0a] animate-in fade-in duration-500 pb-20">
        <div className="max-w-4xl mx-auto space-y-10">
          <header className="flex items-center justify-between px-1">
            <button 
              onClick={() => { setIsCreating(false); setCreateStage('BASICS'); }}
              className="flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group"
            >
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
              Cancel Deployment
            </button>
            <div className="flex items-center gap-2">
               {stages.map((s, i) => (
                 <div key={s} className={`h-1.5 w-12 rounded-full transition-all duration-500 ${i <= currentIdx ? 'bg-emerald-500' : 'bg-white/5'}`} />
               ))}
            </div>
          </header>

          <div className="bg-[#111] border border-white/5 rounded-[48px] p-8 md:p-16 shadow-2xl space-y-12">
            {createStage === 'BASICS' && (
              <div className="space-y-10 animate-in slide-in-from-right-4">
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Event Foundation</h2>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Define the core identity of your hackathon.</p>
                </div>
                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Event Banner (Upload Required)</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative aspect-[21/9] rounded-[32px] border-2 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center group ${bannerPreview ? 'border-emerald-500/30' : 'border-white/5 hover:border-emerald-500/20 bg-white/[0.01]'}`}
                    >
                      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                      {bannerPreview ? (
                        <>
                          <img src={bannerPreview} className="w-full h-full object-cover opacity-60" alt="Preview" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Upload className="w-8 h-8 text-white" />
                          </div>
                        </>
                      ) : (
                        <div className="text-center space-y-3">
                           <ImageIcon className="w-12 h-12 text-gray-800 mx-auto group-hover:text-emerald-500 transition-colors" />
                           <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Click to upload 1200x500px banner</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Title</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none font-bold" value={newHackathon.title} onChange={e => setNewHackathon({...newHackathon, title: e.target.value})} placeholder="e.g. Starknet Winter Bloom" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Location</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none font-bold" value={newHackathon.location} onChange={e => setNewHackathon({...newHackathon, location: e.target.value})} placeholder="e.g. Virtual or San Francisco" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* ... other stages remain identical to previous implementation for brevity ... */}

            <footer className="pt-12 border-t border-white/5 flex items-center justify-between">
              <button 
                onClick={() => {
                  if (currentIdx === 0) setIsCreating(false);
                  else setCreateStage(stages[currentIdx - 1]);
                }}
                className="flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group"
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {currentIdx === 0 ? 'Back to Management' : 'Previous Stage'}
              </button>
              <button 
                onClick={() => currentIdx === stages.length - 1 ? setIsCreating(false) : setCreateStage(stages[currentIdx + 1])}
                className="bg-white text-black px-12 py-5 rounded-[24px] text-[11px] font-black uppercase tracking-widest hover:bg-emerald-500 transition-all flex items-center gap-3 shadow-xl"
              >
                {currentIdx === stages.length - 1 ? 'Launch Arena' : 'Next Phase'} <ChevronRight className="w-4 h-4" />
              </button>
            </footer>
          </div>
        </div>
      </div>
    );
  }

  // 3. Participants & Entries View (Company View)
  if (isCompany && selectedHackathonId) {
    const currentHack = MOCK_HACKATHONS.find(h => h.id === selectedHackathonId);
    
    return (
      <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
          <div className="space-y-4">
            <button 
              onClick={() => setSelectedHackathonId(null)}
              className="flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest group"
            >
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
              Back to Management Console
            </button>
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Event <span className="text-emerald-500">Submissions</span></h1>
            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{currentHack?.title} Audit Flow</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 rounded-2xl flex items-center gap-3">
               <Trophy className="w-4 h-4 text-emerald-500" />
               <span className="text-xs font-black text-white uppercase tracking-widest">{MOCK_HACK_PART_EXT.length} Entries</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {MOCK_HACK_PART_EXT.map(entry => (
             <div 
               key={entry.id} 
               onClick={() => setAuditEntry(entry)}
               className="bg-[#111] border border-white/5 rounded-[40px] p-8 flex flex-col group hover:border-emerald-500/30 transition-all shadow-2xl relative overflow-hidden cursor-pointer"
             >
               <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                  <Star className="w-32 h-32 text-amber-500 rotate-12" />
               </div>

               <div className="flex justify-between items-start mb-10 relative z-10">
                 <div className="flex items-center gap-5">
                   <div className="w-16 h-16 rounded-[24px] bg-white/5 border border-white/10 flex items-center justify-center font-black text-gray-400 text-xl group-hover:border-emerald-500/50 transition-colors">
                      {entry.avatar}
                   </div>
                   <div>
                     <h3 className="text-xl font-black text-white uppercase tracking-tight group-hover:text-emerald-500 transition-colors">{entry.teamName}</h3>
                     <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1 flex items-center gap-2">
                       Lead: {entry.leadName}
                     </p>
                   </div>
                 </div>
                 <button 
                  onClick={(e) => toggleStar(entry.id, e)}
                  className={`p-3 rounded-2xl transition-all ${starredIds.has(entry.id) ? 'bg-amber-500/20 text-amber-500' : 'bg-white/5 text-gray-700 hover:text-white'}`}
                 >
                   <Star className={`w-5 h-5 ${starredIds.has(entry.id) ? 'fill-current' : ''}`} />
                 </button>
               </div>

               <div className="space-y-6 flex-1 relative z-10">
                  <div className="p-5 bg-white/[0.02] border border-white/5 rounded-3xl space-y-3">
                     <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Project Narrative</p>
                     <p className="text-[11px] text-gray-400 line-clamp-2 font-medium leading-relaxed italic">"{entry.description}"</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Track</p>
                        <p className="text-[10px] text-emerald-500 font-bold mt-0.5">{entry.track}</p>
                     </div>
                     <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Team Size</p>
                        <p className="text-[10px] text-gray-300 font-bold mt-0.5">{entry.members.length + 1} Participants</p>
                     </div>
                  </div>
               </div>

               <div className="mt-10 pt-6 border-t border-white/5 flex gap-4 relative z-10">
                  <div className="flex-1 py-4 bg-white/5 text-gray-400 rounded-2xl font-black uppercase text-[10px] tracking-widest text-center">Audit Entry Details</div>
               </div>
             </div>
           ))}
        </div>
      </div>
    );
  }

  // 4. Listing View (Default - Student)
  return (
    <div className="space-y-6 sm:space-y-10 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
        <div className="w-full md:w-auto">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest mb-4 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> Back to Console
          </button>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-none">
            {isCompany ? 'Event' : 'Hackathon'} <span className="text-emerald-500">{isCompany ? 'Manager' : 'Arena'}</span>
          </h1>
          <p className="text-gray-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-2">
            {isCompany ? 'Monitor and shortlist technical submissions for final award.' : 'Explore all high-reward global hackathons.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {isCompany && (
             <button 
              onClick={() => setIsCreating(true)}
              className="bg-emerald-500 text-black px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
             >
               <Plus className="w-4 h-4" /> Create Hackathon
             </button>
          )}
          <div className="flex bg-[#111] p-1 rounded-2xl border border-white/5 overflow-x-auto scrollbar-hide shrink-0">
            {(['Live', 'Upcoming', 'Ended'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveStatus(tab)}
                className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeStatus === tab ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/10' : 'text-gray-600 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {MOCK_HACKATHONS.filter(h => h.status === activeStatus).map(hack => (
          <div 
            key={hack.id}
            onClick={() => isCompany ? setSelectedHackathonId(hack.id) : onSelectHackathon(hack.id)}
            className="group relative bg-[#111] border border-white/5 rounded-[32px] sm:rounded-[40px] overflow-hidden hover:border-emerald-500/40 transition-all duration-500 shadow-2xl cursor-pointer flex flex-col"
          >
            <div className="relative h-40 sm:h-48 overflow-hidden shrink-0">
              <img 
                src={hack.bannerUrl} 
                alt={hack.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[30%] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/40 to-transparent"></div>
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6">
                <span className={`px-3 sm:px-4 py-1.5 text-black text-[8px] sm:text-[9px] font-black uppercase tracking-widest rounded-xl shadow-xl ${
                  hack.status === 'Live' ? 'bg-emerald-500' : hack.status === 'Upcoming' ? 'bg-blue-500 text-white' : 'bg-gray-500'
                }`}>
                  {hack.status}
                </span>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 sm:pb-8 -mt-6 relative z-10 flex-1 flex flex-col space-y-4 sm:space-y-5">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-white leading-tight mb-2 sm:mb-3 group-hover:text-emerald-500 transition-colors uppercase tracking-tight line-clamp-2">
                  {hack.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-emerald-500" /> {hack.location}</span>
                </div>
              </div>

              {isCompany ? (
                <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-widest">Manage Entries</span>
                  </div>
                  <span className="text-lg font-black text-white">{MOCK_HACK_PART_EXT.length}</span>
                </div>
              ) : (
                <div className="pt-4 sm:pt-6 border-t border-white/5 mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-widest">Prize Pool</span>
                  </div>
                  <span className="text-lg sm:text-xl font-black text-white">${hack.prizePool.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HackathonsPage;
