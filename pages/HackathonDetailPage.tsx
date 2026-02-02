
import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, Trophy, Calendar, Zap, Rocket, CheckCircle2, 
  Github, Video, Send, X, BookOpen, MessageSquare, Info, ShieldAlert,
  Users, UserPlus, Plus, Search, MapPin, Code2, Globe, FileText, 
  Link2, Upload, Trash2, ChevronRight, ChevronLeft, Mail, AlertCircle,
  Loader2, Sparkles, ShieldCheck
} from 'lucide-react';
import { Hackathon, HackathonTrack, HackathonTeam } from '../types';
import { MOCK_TEAMS } from '../constants';

interface HackathonDetailPageProps {
  hackathon: Hackathon;
  onBack: () => void;
}

type SubmissionStep = 'PROFILE' | 'DETAILS' | 'TEAM' | 'REVIEW';

interface TeamMember {
  fullName: string;
  role: string;
}

const HackathonDetailPage: React.FC<HackathonDetailPageProps> = ({ hackathon, onBack }) => {
  const [selectedTrack, setSelectedTrack] = useState<HackathonTrack | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [joinSuccess, setJoinSuccess] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<HackathonTeam | null>(null);
  const [currentStep, setCurrentStep] = useState<SubmissionStep>('PROFILE');

  // Team Creation State
  const [isCreatingTeam, setIsCreatingTeam] = useState(false);
  const [newTeamData, setNewTeamData] = useState({
    name: '',
    isRecruiting: true,
    lookingFor: '',
    maxMembers: 3
  });

  // Submission Form State
  const [submissionData, setSubmissionData] = useState({
    projectName: '',
    repoUrl: '',
    demoUrl: '',
    description: '',
    documentationFile: null as File | null,
    isTeamProject: false,
    externalTeam: [] as TeamMember[],
    contactEmail: 'alex.j@example.com',
    socialHandle: '@alexj_dev'
  });

  const [tempMember, setTempMember] = useState<TeamMember>({ fullName: '', role: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setSubmissionData(prev => ({ ...prev, documentationFile: file }));
    } else if (file) {
      alert("Please upload a PDF document.");
    }
  };

  const addTeamMember = () => {
    if (tempMember.fullName && tempMember.role) {
      setSubmissionData(prev => ({
        ...prev,
        externalTeam: [...prev.externalTeam, tempMember]
      }));
      setTempMember({ fullName: '', role: '' });
    }
  };

  const removeTeamMember = (index: number) => {
    setSubmissionData(prev => ({
      ...prev,
      externalTeam: prev.externalTeam.filter((_, i) => i !== index)
    }));
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreatingTeam(true);
    setTimeout(() => {
      setIsCreatingTeam(false);
      setShowTeamModal(false);
      alert(`${newTeamData.name} has been established. You are now the Team Lead.`);
      setNewTeamData({ name: '', isRecruiting: true, lookingFor: '', maxMembers: 3 });
    }, 1500);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSubmitModal(false);
      alert("Hackathon entry dispatched successfully!");
      onBack();
    }, 2500);
  };

  const handleJoinRequest = () => {
    setIsJoining(true);
    setTimeout(() => {
      setIsJoining(false);
      setJoinSuccess(true);
      setTimeout(() => {
        setJoinSuccess(false);
        setShowJoinModal(false);
        setSelectedTeam(null);
      }, 2000);
    }, 1500);
  };

  const nextStep = () => {
    if (currentStep === 'PROFILE') setCurrentStep('DETAILS');
    else if (currentStep === 'DETAILS') setCurrentStep('TEAM');
    else if (currentStep === 'TEAM') setCurrentStep('REVIEW');
  };

  const prevStep = () => {
    if (currentStep === 'DETAILS') setCurrentStep('PROFILE');
    else if (currentStep === 'TEAM') setCurrentStep('DETAILS');
    else if (currentStep === 'REVIEW') setCurrentStep('TEAM');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-500 pb-20 px-4 sm:px-0">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Explore
        </button>
        <div className="flex gap-3">
           <button 
             onClick={() => setShowRulesModal(true)}
             className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all"
           >
             <BookOpen className="w-4 h-4" /> Rules
           </button>
           <button 
             onClick={() => setShowQuestionModal(true)}
             className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all"
           >
             <MessageSquare className="w-4 h-4" /> Ask
           </button>
        </div>
      </div>

      {/* Hero Banner Area */}
      <div className="relative bg-[#0f0f0f] border border-white/5 rounded-[48px] p-8 md:p-12 overflow-hidden shadow-2xl group">
        <div className="absolute inset-0 opacity-20 pointer-events-none grayscale group-hover:grayscale-0 transition-all duration-700">
           <img src={hackathon.bannerUrl} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/90 to-[#0f0f0f]/40"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-4">
              <span className="px-4 py-1.5 bg-emerald-500 text-black text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg">
                {hackathon.status}
              </span>
              <div className="flex items-center gap-2 text-[9px] text-gray-300 font-bold uppercase tracking-widest">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" /> {hackathon.location}
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tighter uppercase">{hackathon.title}</h1>
            <p className="text-gray-400 text-sm max-w-xl font-medium leading-relaxed uppercase tracking-tight">{hackathon.description}</p>
          </div>

          <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 p-8 rounded-[40px] text-center min-w-[200px] shadow-2xl">
            <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest mb-1">Prize Pool</p>
            <p className="text-3xl font-black text-white mb-4">${hackathon.prizePool.toLocaleString()}</p>
            <div className="flex items-center justify-center gap-2 text-emerald-500">
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[9px] font-black uppercase tracking-widest">Feb 1, 2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tracks Selection Grid - REDESIGNED TO BE SMALLER */}
      <section className="space-y-6 pt-6 border-t border-white/5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-white uppercase tracking-tighter">Event <span className="text-emerald-500">Tracks</span></h2>
          <Trophy className="w-5 h-5 text-emerald-500" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hackathon.tracks.map((track) => (
            <div 
              key={track.id}
              onClick={() => setSelectedTrack(track)}
              className={`p-6 rounded-[32px] border transition-all cursor-pointer relative overflow-hidden group flex flex-col h-full ${
                selectedTrack?.id === track.id 
                  ? 'bg-emerald-500/10 border-emerald-500 shadow-xl' 
                  : 'bg-[#111] border-white/5 hover:border-emerald-500/20'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                 <div className={`p-3 rounded-xl ${selectedTrack?.id === track.id ? 'bg-emerald-500 text-black' : 'bg-white/5 text-gray-500'}`}>
                    <Rocket className="w-5 h-5" />
                 </div>
                 <div className="text-right">
                    <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Yield</p>
                    <p className={`text-lg font-black ${selectedTrack?.id === track.id ? 'text-white' : 'text-gray-400'}`}>
                      ${track.prize.toLocaleString()}
                    </p>
                 </div>
              </div>
              <h3 className="text-base font-black text-white mb-2 uppercase tracking-tight">{track.title}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-medium mb-6 uppercase tracking-tight line-clamp-2">{track.description}</p>
              
              <div className={`mt-auto flex items-center gap-2 text-[8px] font-black uppercase tracking-widest ${selectedTrack?.id === track.id ? 'text-emerald-500' : 'text-gray-700'}`}>
                 {selectedTrack?.id === track.id ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-4 h-4 rounded-full border border-white/5" />}
                 {selectedTrack?.id === track.id ? 'Active Focus' : 'Select Track'}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Squad Management */}
      <section className="space-y-6 pt-6 border-t border-white/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-white uppercase tracking-tighter">Squad <span className="text-emerald-500">Nodes</span></h2>
            <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest">Connect with other architects to accelerate building.</p>
          </div>
          <button 
            onClick={() => setShowTeamModal(true)}
            className="bg-emerald-500 text-black px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Create Squad
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
           {MOCK_TEAMS.map(team => (
             <div key={team.id} className="bg-[#111] border border-white/5 rounded-[32px] p-6 flex flex-col group hover:border-emerald-500/30 transition-all shadow-xl">
               <div className="flex justify-between items-start mb-4">
                 <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-emerald-500 font-black">
                   {team.name[0]}
                 </div>
                 <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${team.isRecruiting ? 'bg-emerald-500/10 text-emerald-500' : 'bg-white/5 text-gray-500'}`}>
                   {team.isRecruiting ? 'Recruiting' : 'Full'}
                 </span>
               </div>
               <h4 className="text-sm font-black text-white mb-1 uppercase tracking-tight truncate">{team.name}</h4>
               <p className="text-[8px] text-gray-500 font-bold uppercase tracking-[0.2em] mb-4">Lead: {team.leader}</p>
               <button 
                 disabled={!team.isRecruiting}
                 onClick={() => { setSelectedTeam(team); setShowJoinModal(true); }}
                 className={`w-full py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                   team.isRecruiting ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg' : 'bg-white/5 text-gray-700 cursor-not-allowed'
                 }`}
               >
                 Request Join
               </button>
             </div>
           ))}
        </div>
      </section>

      {/* Submission CTA - UPDATED TO BE FULL PAGE */}
      <div className={`p-12 md:p-20 rounded-[48px] text-center border transition-all duration-500 ${
        selectedTrack ? 'bg-emerald-500 border-emerald-400 text-black shadow-2xl shadow-emerald-500/20' : 'bg-[#111] border-white/5 text-gray-700 opacity-50 grayscale'
      }`}>
        <h3 className="text-3xl font-black mb-3 uppercase tracking-tighter">Ready to Deploy?</h3>
        <p className="text-sm font-bold mb-10 max-w-md mx-auto opacity-80 uppercase tracking-tight">
          Ship your verified source to the <b>{selectedTrack?.title || 'selected'}</b> track for final audit.
        </p>
        <button 
          disabled={!selectedTrack}
          onClick={() => { setShowSubmitModal(true); setCurrentStep('PROFILE'); }}
          className="bg-black text-white px-12 py-5 rounded-[24px] text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-black/20"
        >
          Begin Submission Sequence
        </button>
      </div>

      {/* Overlays / Modals - Now styled as full screen within content */}
      {showSubmitModal && (
        <div className="fixed inset-0 lg:left-64 z-[200] bg-[#0a0a0a] flex flex-col animate-in slide-in-from-right-10 duration-500">
           <div className="max-w-3xl mx-auto w-full h-full flex flex-col p-6 sm:p-12 overflow-y-auto custom-scrollbar">
              <button onClick={() => setShowSubmitModal(false)} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group mb-12">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Exit Submission
              </button>
              
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-[28px] flex items-center justify-center border border-emerald-500/20">
                  <Rocket className="w-8 h-8 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Hackathon Entry</h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Building for: {selectedTrack?.title}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-10">
                {(['PROFILE', 'DETAILS', 'TEAM', 'REVIEW'] as SubmissionStep[]).map((s, idx) => (
                  <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                    currentStep === s ? 'bg-emerald-500' : 
                    (['PROFILE', 'DETAILS', 'TEAM', 'REVIEW'].indexOf(currentStep) > idx) ? 'bg-emerald-500/40' : 'bg-white/5'
                  }`} />
                ))}
              </div>

              <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 md:p-12 mb-20 shadow-2xl">
                {currentStep === 'PROFILE' && (
                  <div className="space-y-6 animate-in slide-in-from-right-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Project Name</label>
                      <input 
                        required 
                        type="text" 
                        value={submissionData.projectName}
                        onChange={e => setSubmissionData({...submissionData, projectName: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white focus:border-emerald-500/50 outline-none font-black" 
                        placeholder="e.g. Nexus Protocol"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">GitHub / Source Node</label>
                      <input required type="url" value={submissionData.repoUrl} onChange={e => setSubmissionData({...submissionData, repoUrl: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm text-white focus:border-emerald-500/50 outline-none" placeholder="https://github.com/..." />
                    </div>
                    <button onClick={nextStep} className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase text-[11px] mt-6">Continue Sequence</button>
                  </div>
                )}
                
                {/* ... other steps follow same pattern ... */}
                {currentStep === 'DETAILS' && (
                   <div className="space-y-6 animate-in slide-in-from-right-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Technical Implementation</label>
                        <textarea required value={submissionData.description} onChange={e => setSubmissionData({...submissionData, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white h-48 focus:border-emerald-500/50 outline-none resize-none" placeholder="Describe the stack and logic..." />
                      </div>
                      <div className="flex gap-4">
                         <button onClick={prevStep} className="flex-1 py-5 bg-white/5 text-gray-400 rounded-2xl font-black uppercase text-[11px]">Back</button>
                         <button onClick={nextStep} className="flex-1 py-5 bg-emerald-500 text-black rounded-2xl font-black uppercase text-[11px]">Next</button>
                      </div>
                   </div>
                )}
                
                {currentStep === 'TEAM' && (
                  <div className="space-y-8 animate-in slide-in-from-right-4">
                     <div className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
                        <p className="text-xs font-bold text-white uppercase tracking-tight">Collaboration Mode</p>
                        <button onClick={() => setSubmissionData({...submissionData, isTeamProject: !submissionData.isTeamProject})} className={`w-12 h-6 rounded-full relative transition-all ${submissionData.isTeamProject ? 'bg-emerald-500' : 'bg-white/10'}`}>
                           <div className={`absolute top-1 w-4 h-4 rounded-full bg-black transition-all ${submissionData.isTeamProject ? 'left-7' : 'left-1'}`} />
                        </button>
                     </div>
                     <div className="flex gap-4">
                        <button onClick={prevStep} className="flex-1 py-5 bg-white/5 text-gray-400 rounded-2xl font-black uppercase text-[11px]">Back</button>
                        <button onClick={nextStep} className="flex-1 py-5 bg-emerald-500 text-black rounded-2xl font-black uppercase text-[11px]">Review</button>
                     </div>
                  </div>
                )}

                {currentStep === 'REVIEW' && (
                   <div className="space-y-8 animate-in slide-in-from-right-4 text-center">
                      {/* // Fix: Using ShieldCheck icon for review step */}
                      <ShieldCheck className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
                      <h4 className="text-xl font-black text-white uppercase tracking-tighter">Commit Entry</h4>
                      <p className="text-gray-500 text-xs font-medium leading-relaxed uppercase tracking-tight">Your solution for <b>{submissionData.projectName}</b> will be dispatched for audit. This action cannot be undone.</p>
                      <div className="flex gap-4 pt-6">
                        <button onClick={prevStep} className="flex-1 py-5 bg-white/5 text-gray-400 rounded-2xl font-black uppercase text-[11px]">Modify</button>
                        <button onClick={handleFinalSubmit} className="flex-[2] py-5 bg-emerald-500 text-black rounded-2xl font-black uppercase text-[11px] shadow-2xl">Confirm & Ship</button>
                      </div>
                   </div>
                )}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default HackathonDetailPage;
