
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Clock, Trophy, CheckCircle2, Building2, ExternalLink, 
  Send, X, Github, Globe, AlertCircle, Rocket, 
  Terminal, Bug, ChevronRight, Check, Briefcase, Play, Timer
} from 'lucide-react';
import { Challenge } from '../types';

interface ChallengeDetailPageProps {
  challenge: Challenge;
  onBack: () => void;
  onSubmit: () => void;
  onViewCompany: () => void;
  onStartProject?: (id: string) => void;
  startImmediately?: boolean;
  isAlreadySubmitted?: boolean;
}

const ChallengeDetailPage: React.FC<ChallengeDetailPageProps> = ({ 
  challenge, 
  onBack, 
  onSubmit, 
  onViewCompany,
  onStartProject,
  startImmediately = false,
  isAlreadySubmitted = false
}) => {
  const [isProjectStarted, setIsProjectStarted] = useState(startImmediately);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [timeLeft, setTimeLeft] = useState(48 * 3600);

  useEffect(() => {
    let timer: any;
    // Only run timer if not already submitted
    if (isProjectStarted && !isAlreadySubmitted && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isProjectStarted, timeLeft, isAlreadySubmitted]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const [submissionData, setSubmissionData] = useState({
    repoUrl: '',
    liveUrl: '',
    summaryOfFixes: ''
  });

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSubmitModal(false);
      onSubmit();
    }, 2000);
  };

  const handleStartProject = () => {
    if (isAlreadySubmitted) return;
    setIsProjectStarted(true);
    if (onStartProject) {
        onStartProject(challenge.id);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-20 px-4 sm:px-0">
      <div className="flex items-center justify-between px-1">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group">
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> {isAlreadySubmitted ? 'Back to Arena' : 'Exit Preview'}
        </button>
        {isProjectStarted && !isAlreadySubmitted && (
          <div className="flex items-center gap-2 bg-[#111] border border-emerald-500/20 px-4 py-2 rounded-2xl shadow-xl">
            <Timer className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span className="text-xs font-black text-white tabular-nums tracking-widest">
              {formatTime(timeLeft)}
            </span>
          </div>
        )}
        {isAlreadySubmitted && (
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-2xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">
              Project Completed
            </span>
          </div>
        )}
      </div>

      <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={onViewCompany}
                className="flex items-center gap-1.5 text-[10px] text-emerald-500 font-black uppercase tracking-widest hover:underline"
              >
                <Building2 className="w-3.5 h-3.5" /> {challenge.companyName}
              </button>
              {challenge.rewardType !== 'Bounty' && (
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border ${
                    challenge.rewardType === 'Contract' ? 'bg-purple-500/5 text-purple-500 border-purple-500/20' : 'bg-blue-500/5 text-blue-500 border-blue-500/20'
                }`}>
                  {challenge.rewardType} Position
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tighter uppercase">{challenge.title}</h1>
            <div className="flex flex-wrap gap-2 pt-2">
              {challenge.tags.map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-xl text-[10px] text-gray-400 font-black uppercase tracking-widest">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className={`p-8 rounded-[32px] text-center min-w-[240px] border shadow-2xl hidden md:block ${
              challenge.rewardType === 'Bounty' ? 'bg-emerald-500/5 border-emerald-500/20' : 
              challenge.rewardType === 'Contract' ? 'bg-purple-500/5 border-purple-500/20' :
              'bg-blue-500/5 border-blue-500/20'
          }`}>
            <p className={`text-[9px] font-black uppercase tracking-[0.3em] mb-3 ${
                challenge.rewardType === 'Bounty' ? 'text-emerald-500/50' : 
                challenge.rewardType === 'Contract' ? 'text-purple-500/50' :
                'text-blue-500/50'
            }`}>
              Guaranteed Reward
            </p>
            <p className="text-2xl sm:text-3xl font-black text-white tracking-tighter uppercase leading-none">
              {challenge.rewardType === 'Bounty' ? `$${challenge.reward}` : challenge.reward}
            </p>
          </div>
        </div>

        <div className="mb-12 p-8 bg-white/[0.01] border border-white/5 rounded-[32px] space-y-8">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-emerald-500" />
            <h3 className="text-[11px] font-black text-white uppercase tracking-[0.3em]">Technical Roadmap</h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-medium">
            Acquire the codebase and implement the fixes following the official documentation. 
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="#" className="flex items-center justify-between p-5 bg-white/5 rounded-[24px] border border-white/5 hover:border-emerald-500/30 transition-all group">
              <div className="flex items-center gap-4">
                <Github className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                <span className="text-[11px] font-black text-white uppercase tracking-widest">Fixed Repository</span>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-800" />
            </a>
            <div className="flex items-center justify-between p-5 bg-red-500/5 rounded-[24px] border border-red-500/10">
              <div className="flex items-center gap-4">
                <Bug className="w-5 h-5 text-red-500" />
                <span className="text-[11px] font-black text-white uppercase tracking-widest">Issue #402 Log</span>
              </div>
              <span className="px-2 py-1 bg-red-500/10 text-red-500 text-[8px] font-black uppercase rounded-lg">High Priority</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 border-t border-white/5 pt-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
              <Clock className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-[9px] uppercase font-black text-gray-600 tracking-widest">Duration</p>
              <p className="text-sm font-black text-white uppercase">48 Hour Window</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-[9px] uppercase font-black text-gray-600 tracking-widest">Verification</p>
              <p className="text-sm font-black text-white uppercase">Audit Required</p>
            </div>
          </div>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-4">Task Overview</h3>
            <p className="text-gray-500 leading-relaxed font-medium text-sm sm:text-base">{challenge.description}</p>
          </section>
        </div>

        {/* Action Bar - Context aware */}
        <div className="mt-16 pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-8">
          {isAlreadySubmitted ? (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between p-8 bg-emerald-500/5 rounded-[32px] border border-emerald-500/10">
              <div className="text-center sm:text-left mb-6 sm:mb-0">
                <p className="text-white text-xl font-black uppercase tracking-tighter mb-1">Submission Under Review</p>
                <p className="text-[10px] text-emerald-500/60 uppercase tracking-[0.2em] font-black">Your verified solution is being audited by the engineering board.</p>
              </div>
              <button 
                disabled
                className="w-full sm:w-auto bg-white/5 text-gray-500 px-12 py-5 rounded-[24px] font-black uppercase tracking-widest text-[11px] cursor-not-allowed"
              >
                Already Submitted
              </button>
            </div>
          ) : !isProjectStarted ? (
            <>
                <div className="text-center sm:text-left">
                    <p className="text-white text-xl font-black uppercase tracking-tighter mb-1">Begin Challenge?</p>
                    <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em] font-black">Starting will trigger the professional audit clock.</p>
                </div>
                <button 
                    onClick={handleStartProject}
                    className="w-full sm:w-auto bg-white text-black px-12 py-5 rounded-[24px] font-black uppercase tracking-widest text-[11px] hover:bg-emerald-500 transition-all flex items-center justify-center gap-3 shadow-2xl"
                >
                    Accept & Start <Play className="w-4 h-4 fill-current" />
                </button>
            </>
          ) : (
            <>
                <div className="text-center sm:text-left">
                    <p className="text-emerald-500 text-xl font-black uppercase tracking-tighter mb-1">Project is Live</p>
                    <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em] font-black">Ship your final solution to the review board.</p>
                </div>
                <button 
                    onClick={() => setShowSubmitModal(true)}
                    className="w-full sm:w-auto bg-emerald-500 text-black px-16 py-5 rounded-[24px] font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-emerald-500/20"
                >
                    Submit Entry <Send className="w-4 h-4" />
                </button>
            </>
          )}
        </div>
      </div>

      {showSubmitModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => !isSubmitting && setShowSubmitModal(false)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-lg p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl">
            <button onClick={() => setShowSubmitModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-all" disabled={isSubmitting}>
              <X className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-5 mb-10">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                <Terminal className="w-7 h-7 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Final Submission</h3>
                <div className="flex items-center gap-2 mt-1.5">
                   <Clock className="w-3.5 h-3.5 text-emerald-500/50" />
                   <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest tabular-nums">{formatTime(timeLeft)} left</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleFinalSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">GitHub PR / Repo Link</label>
                <div className="relative group">
                  <Github className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
                  <input required type="url" value={submissionData.repoUrl} onChange={e => setSubmissionData({...submissionData, repoUrl: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-sm text-white focus:border-emerald-500/50 outline-none" placeholder="https://github.com/..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Live Preview (Optional)</label>
                <div className="relative group">
                  <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="url" value={submissionData.liveUrl} onChange={e => setSubmissionData({...submissionData, liveUrl: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-sm text-white focus:border-emerald-500/50 outline-none" placeholder="https://..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Technical Implementation Note</label>
                <textarea required value={submissionData.summaryOfFixes} onChange={e => setSubmissionData({...submissionData, summaryOfFixes: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-3xl py-5 px-6 text-sm text-white h-40 focus:border-emerald-500/50 outline-none resize-none leading-relaxed" placeholder="Briefly describe your solution architecture..." />
              </div>

              <button type="submit" disabled={isSubmitting || !submissionData.repoUrl || !submissionData.summaryOfFixes} className={`w-full py-5 rounded-[24px] font-black uppercase tracking-widest text-[11px] transition-all shadow-2xl ${!isSubmitting && submissionData.repoUrl && submissionData.summaryOfFixes ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-emerald-500/20' : 'bg-white/5 text-gray-700 cursor-not-allowed'}`}>
                {isSubmitting ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin mx-auto"></div> : 'Confirm & Submit'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallengeDetailPage;
