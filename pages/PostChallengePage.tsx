
import React, { useState } from 'react';
import { 
  FilePlus, 
  Rocket, 
  Eye, 
  ArrowLeft, 
  Trophy, 
  Target, 
  Code2, 
  Zap,
  CheckCircle2,
  XCircle,
  Building2,
  Clock,
  Briefcase,
  ShieldCheck,
  Search,
  ExternalLink,
  ChevronRight,
  Github,
  Globe,
  User,
  Shield,
  // Fix: Added missing Terminal icon import
  Terminal
} from 'lucide-react';

const PostChallengePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [showPreview, setShowPreview] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Medium',
    reward: '500',
    rewardType: 'Bounty',
    tags: 'React, TypeScript, Frontend'
  });

  const handleDeploy = () => {
    setIsDeploying(true);
    setTimeout(() => {
      setIsDeploying(false);
      onBack();
    }, 2000);
  };

  const PreviewModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={() => setShowPreview(false)}></div>
      <div className="bg-[#0c0c0c] border border-emerald-500/30 rounded-[48px] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-300 p-8 sm:p-16 shadow-[0_0_100px_rgba(16,185,129,0.1)]">
        <button 
          onClick={() => setShowPreview(false)}
          className="absolute top-8 right-8 p-3 bg-white/5 rounded-full text-gray-500 hover:text-white transition-colors border border-white/10"
        >
          <XCircle className="w-6 h-6" />
        </button>

        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mb-6">
            <ShieldCheck className="w-4 h-4" /> Secure Listing Preview
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter">{formData.title || 'Untitled Operation'}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <div className="bg-white/[0.02] p-8 rounded-[32px] border border-white/5 text-center">
             {formData.rewardType === 'Bounty' ? <Trophy className="w-8 h-8 text-emerald-500 mx-auto mb-3" /> : <Briefcase className="w-8 h-8 text-blue-500 mx-auto mb-3" />}
             <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Reward</p>
             <p className="text-2xl font-black text-white">{formData.rewardType === 'Bounty' ? `$${formData.reward}` : formData.reward}</p>
           </div>
           <div className="bg-white/[0.02] p-8 rounded-[32px] border border-white/5 text-center">
             <Target className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
             <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Difficulty</p>
             <p className="text-2xl font-black text-white">{formData.difficulty}</p>
           </div>
           <div className="bg-white/[0.02] p-8 rounded-[32px] border border-white/5 text-center">
             <Code2 className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
             <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Stack</p>
             <p className="text-sm font-black text-white truncate px-2">{formData.tags}</p>
           </div>
        </div>

        <div className="prose prose-invert max-w-none mb-16">
          <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest flex items-center gap-3">
            <Zap className="w-5 h-5 text-emerald-500" /> Operational Brief
          </h3>
          <p className="text-gray-400 leading-relaxed whitespace-pre-wrap text-base font-medium">
            {formData.description || 'No brief provided...'}
          </p>
        </div>

        <div className="p-8 bg-emerald-500/5 rounded-[32px] border border-emerald-500/10 mb-10 flex items-start gap-4">
           <Shield className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
           <p className="text-xs text-emerald-200/60 leading-relaxed font-bold uppercase tracking-tight">
             Encryption active. This challenge will be deployed to the verified talent arena. Results will be logged on the platform ledger.
           </p>
        </div>

        <button onClick={handleDeploy} className="w-full bg-emerald-500 text-black py-6 rounded-[24px] font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-emerald-500/20 hover:bg-emerald-400 transition-all flex items-center justify-center gap-3">
          {isDeploying ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div> : <>Initialize Deployment <Rocket className="w-4 h-4" /></>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-1">
        <div className="space-y-4">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> Back to Console
          </button>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">Deploy <span className="text-emerald-500">Mission</span></h1>
          <p className="text-xs font-bold text-gray-600 uppercase tracking-widest">Construct high-impact technical audits for elite talent.</p>
        </div>
      </header>

      <div className="bg-[#111] border border-white/5 rounded-[48px] p-8 sm:p-16 shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Terminal className="w-64 h-64 text-emerald-500" />
        </div>

        <div className="space-y-12 relative z-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2 flex items-center gap-2">
              <Zap className="w-3 h-3 text-emerald-500" /> Operation Title
            </label>
            <input 
              type="text" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full bg-white/[0.02] border border-white/10 rounded-3xl py-6 px-8 text-lg text-white font-black outline-none focus:border-emerald-500/50 shadow-inner" 
              placeholder="e.g. Protocol-X Smart Contract Audit" 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2">Reward Protocol</label>
              <select 
                value={formData.rewardType}
                onChange={(e) => setFormData({...formData, rewardType: e.target.value as any})}
                className="w-full bg-[#161616] border border-white/10 rounded-3xl py-5 px-8 text-xs font-black text-white outline-none focus:border-emerald-500/50 appearance-none cursor-pointer"
              >
                <option value="Bounty">Financial Bounty</option>
                <option value="Full-Time">Permanent Placement</option>
                <option value="Contract">Project-Based Contract</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2">Verified Yield</label>
              <input 
                type="text" 
                value={formData.reward}
                onChange={(e) => setFormData({...formData, reward: e.target.value})}
                className="w-full bg-white/[0.02] border border-white/10 rounded-3xl py-5 px-8 text-sm text-white font-black outline-none focus:border-emerald-500/50" 
                placeholder={formData.rewardType === 'Bounty' ? 'Value in USD...' : 'e.g. Senior Lead Role'} 
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2">Mission Briefing & Directives</label>
            <textarea 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full bg-white/[0.02] border border-white/10 rounded-[40px] px-8 py-8 text-sm text-white font-medium outline-none focus:border-emerald-500/50 h-64 resize-none leading-relaxed shadow-inner" 
              placeholder="Describe the technical requirements, constraints, and audit criteria..." 
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2">Stack Requirement Identifier</label>
            <input 
              type="text" 
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
              className="w-full bg-white/[0.02] border border-white/10 rounded-3xl py-5 px-8 text-sm text-white font-black outline-none focus:border-emerald-500/50" 
              placeholder="e.g. Rust, ZK-Proofs, Solidity" 
            />
          </div>

          <div className="pt-8 flex gap-4">
             <button 
              onClick={() => setShowPreview(true)}
              className="flex-1 bg-white/5 border border-white/10 text-white py-5 rounded-[24px] font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4" /> Preview Protocol
            </button>
            <button onClick={handleDeploy} className="flex-[2] bg-emerald-500 text-black py-5 rounded-[24px] font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20">
              {isDeploying ? <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div> : <><Rocket className="w-4 h-4" /> Launch Mission</>}
            </button>
          </div>
        </div>
      </div>

      {showPreview && <PreviewModal />}
    </div>
  );
};

export default PostChallengePage;
