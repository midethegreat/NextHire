
import React, { useState } from 'react';
import { CheckCircle2, Clock, XCircle, Search, ExternalLink, MessageSquare, Trophy, ChevronRight, Zap, Code2 } from 'lucide-react';
import { MOCK_SUBMISSIONS } from '../constants';
import { Submission } from '../types';

// Properly type the extended mock submissions using the updated interface
const ALL_SUBMISSIONS: Submission[] = [
  ...MOCK_SUBMISSIONS.map(s => ({ ...s, type: 'Challenge' as const })),
  {
    id: 'sub-hack-1',
    challengeId: 'h-stark',
    studentId: 'st-1',
    studentName: 'Alex Johnson',
    challengeTitle: 'ZK-Bitcoin Scaling Solution',
    status: 'Pending',
    submittedAt: '2023-12-05',
    type: 'Hackathon'
  },
  {
    id: 'sub-hack-2',
    challengeId: 'h-1',
    studentId: 'st-1',
    studentName: 'Alex Johnson',
    challengeTitle: 'DeFi Autonomous Agent',
    status: 'Graded',
    score: 88,
    submittedAt: '2024-11-25',
    feedback: 'Very innovative use of autonomous triggers.',
    type: 'Hackathon'
  }
];

const SubmissionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Graded' | 'Pending' | 'Rejected'>('All');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Challenge' | 'Hackathon'>('All');
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);

  const filteredSubmissions = ALL_SUBMISSIONS.filter(s => {
    const matchesTab = activeTab === 'All' || s.status === activeTab;
    const matchesCategory = activeCategory === 'All' || 
      (activeCategory === 'Challenge' && s.type === 'Challenge') || 
      (activeCategory === 'Hackathon' && s.type === 'Hackathon');
    return matchesTab && matchesCategory;
  });

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1 text-white">My Submissions</h1>
          <p className="text-sm md:text-base text-gray-500">Track your progress and review expert feedback.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Category Filter */}
          <div className="flex items-center bg-[#111] p-1 rounded-xl border border-white/5">
            {['All', 'Challenge', 'Hackathon'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat ? 'bg-white/10 text-white' : 'text-gray-600 hover:text-gray-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex items-center bg-[#111] p-1 rounded-xl border border-white/5">
            {['All', 'Graded', 'Pending', 'Rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab ? 'bg-emerald-500 text-black shadow-lg' : 'text-gray-600 hover:text-gray-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Desktop Table */}
      <div className="hidden md:block bg-[#111] border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Entry / Category</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Submitted</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Score</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {filteredSubmissions.map((sub) => (
                <tr key={sub.id} className="group hover:bg-white/[0.01] transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        sub.type === 'Hackathon' ? 'bg-purple-500/10 text-purple-500' : 'bg-emerald-500/10 text-emerald-500'
                      }`}>
                        {sub.type === 'Hackathon' ? <Zap className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-emerald-500 transition-colors">{sub.challengeTitle}</p>
                        <p className="text-[9px] text-gray-600 font-black uppercase tracking-[0.2em]">{sub.type || 'Challenge'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs text-gray-400 font-medium">{sub.submittedAt}</td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${
                      sub.status === 'Graded' ? 'bg-emerald-500/10 text-emerald-500' :
                      sub.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {sub.status === 'Graded' && <CheckCircle2 className="w-3 h-3" />}
                      {sub.status === 'Pending' && <Clock className="w-3 h-3" />}
                      {sub.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                      {sub.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    {sub.score ? (
                      <span className="text-sm font-black text-white">{sub.score}%</span>
                    ) : (
                      <span className="text-xs text-gray-700 font-bold uppercase">Evaluating</span>
                    )}
                  </td>
                  <td className="px-8 py-6 text-right space-x-2">
                    {sub.status === 'Graded' && (
                      <button 
                        onClick={() => setSelectedSub(sub)}
                        className="p-2.5 bg-white/5 rounded-xl text-gray-400 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                    )}
                    <button className="p-2.5 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="md:hidden space-y-4">
        {filteredSubmissions.map((sub) => (
          <div key={sub.id} className="bg-[#111] border border-white/5 rounded-[32px] p-6 space-y-6 shadow-xl">
            <div className="flex justify-between items-start">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${
                    sub.type === 'Hackathon' ? 'bg-purple-500/10 text-purple-500' : 'bg-emerald-500/10 text-emerald-500'
                  }`}>
                    {sub.type || 'Challenge'}
                  </span>
                </div>
                <h3 className="text-base font-black text-white leading-tight">{sub.challengeTitle}</h3>
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">{sub.submittedAt}</p>
              </div>
              <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${
                sub.status === 'Graded' ? 'bg-emerald-500/10 text-emerald-500' :
                sub.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' :
                'bg-red-500/10 text-red-500'
              }`}>
                {sub.status}
              </span>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <div className="flex flex-col">
                <p className="text-[9px] text-gray-600 uppercase font-black tracking-widest">Score</p>
                <p className="text-xl font-black text-white">{sub.score ? `${sub.score}%` : '—'}</p>
              </div>
              <div className="flex gap-2">
                {sub.status === 'Graded' && (
                  <button onClick={() => setSelectedSub(sub)} className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500">
                    <MessageSquare className="w-5 h-5" />
                  </button>
                )}
                <button className="p-3 bg-white/5 rounded-2xl text-gray-400">
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredSubmissions.length === 0 && (
        <div className="py-32 text-center bg-[#111] rounded-[48px] border border-white/5 shadow-2xl">
          <div className="w-20 h-20 bg-white/5 rounded-[32px] flex items-center justify-center mx-auto mb-6">
            <Search className="w-10 h-10 text-gray-800" />
          </div>
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">No entries detected in this frequency</p>
          <button onClick={() => {setActiveTab('All'); setActiveCategory('All');}} className="mt-8 text-emerald-500 text-[10px] font-black uppercase tracking-widest hover:underline">Reset All Filters</button>
        </div>
      )}

      {/* Feedback Modal */}
      {selectedSub && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setSelectedSub(null)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-lg p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl">
            <button onClick={() => setSelectedSub(null)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-all">
              <XCircle className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-[20px] flex items-center justify-center">
                <Trophy className="w-7 h-7 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Performance Audit</h3>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">{selectedSub.challengeTitle}</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-emerald-500/5 p-6 rounded-3xl border border-emerald-500/10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Verified Mastery</span>
                  <span className="text-3xl font-black text-emerald-500">{selectedSub.score}%</span>
                </div>
                <div className="space-y-2">
                  <p className="text-[9px] font-black text-emerald-500/50 uppercase tracking-widest">Expert Insights</p>
                  <p className="text-sm text-gray-200 leading-relaxed font-medium italic">
                    "{selectedSub.feedback}"
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedSub(null)}
                className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl shadow-emerald-500/20 hover:bg-emerald-400 transition-all"
              >
                Acknowledge Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmissionsPage;
