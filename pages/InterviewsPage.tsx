
import React, { useState } from 'react';
import { Briefcase, Calendar, Clock, User, MessageSquare, Plus, X, Video, ChevronRight, CheckCircle2, MoreVertical } from 'lucide-react';

const MOCK_INTERVIEWS = [
  { id: 'i1', talent: 'Elena Rodriguez', role: 'Lead Product Engineer', date: 'Oct 24, 2024', time: '10:00 AM', status: 'Upcoming' },
  { id: 'i2', talent: 'Alex Johnson', role: 'Senior Frontend Engineer', date: 'Oct 25, 2024', time: '2:30 PM', status: 'Confirmed' },
  { id: 'i3', talent: 'Sarah Chen', role: 'ML Researcher', date: 'Oct 22, 2024', time: '11:15 AM', status: 'Completed' },
];

const InterviewsPage: React.FC = () => {
  const [showSchedule, setShowSchedule] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-white">Interview <span className="text-emerald-500">Pipeline</span></h1>
          <p className="text-gray-500">Manage technical rounds and hiring progress.</p>
        </div>
        <button 
          onClick={() => setShowSchedule(true)}
          className="bg-emerald-500 text-black px-6 py-4 sm:py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/10 w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" /> Schedule Round
        </button>
      </header>

      {/* Desktop View (Table) */}
      <div className="hidden lg:block bg-[#111] border border-white/5 rounded-[40px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Candidate</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Date & Time</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MOCK_INTERVIEWS.map((interview) => (
                <tr key={interview.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-emerald-500 font-bold">
                        {interview.talent[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{interview.talent}</p>
                        <p className="text-[10px] text-gray-500 uppercase font-medium">{interview.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-white font-medium">
                        <Calendar className="w-3 h-3 text-emerald-500" /> {interview.date}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase font-bold">
                        <Clock className="w-3 h-3 text-gray-600" /> {interview.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                      interview.status === 'Completed' ? 'bg-white/5 text-gray-500' : 
                      interview.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {interview.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 bg-white/5 rounded-xl text-gray-500 hover:text-white hover:bg-emerald-500 hover:text-black transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile/Tablet View (Stacked Cards) */}
      <div className="lg:hidden space-y-4">
        {MOCK_INTERVIEWS.map((interview) => (
          <div key={interview.id} className="bg-[#111] border border-white/5 rounded-3xl p-6 relative group overflow-hidden">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-emerald-500 font-black text-lg">
                  {interview.talent[0]}
                </div>
                <div>
                  <h3 className="text-base font-black text-white">{interview.talent}</h3>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{interview.role}</p>
                </div>
              </div>
              <button className="p-2 text-gray-600">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-white/5">
              <div className="space-y-1">
                <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Date</p>
                <p className="text-xs text-white font-bold flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-emerald-500" /> {interview.date}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Time</p>
                <p className="text-xs text-white font-bold flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-emerald-500" /> {interview.time}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${
                interview.status === 'Completed' ? 'bg-white/5 text-gray-500' : 
                interview.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
              }`}>
                {interview.status}
              </span>
              <button className="bg-white/5 p-3 rounded-2xl text-emerald-500 hover:bg-emerald-500 hover:text-black transition-all">
                <Video className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showSchedule && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setShowSchedule(false)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-md p-8 sm:p-12 relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setShowSchedule(false)} className="absolute top-8 right-8 p-2 text-gray-600 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-black text-white mb-8">Schedule Round</h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Select Talent</label>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                  <span className="text-sm text-white font-medium">Search talent pool...</span>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Date</label>
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-white outline-none focus:border-emerald-500/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Time</label>
                  <input type="time" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-white outline-none focus:border-emerald-500/50" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Interview Mode</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 p-4 bg-emerald-500 text-black rounded-2xl font-bold text-[10px] uppercase tracking-widest">
                    <Video className="w-4 h-4" /> Live Call
                  </button>
                  <button className="flex items-center justify-center gap-2 p-4 bg-white/5 border border-white/10 text-gray-400 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:text-white">
                    <MessageSquare className="w-4 h-4" /> Chat Only
                  </button>
                </div>
              </div>

              <button className="w-full bg-emerald-500 text-black py-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-500/20 mt-4">
                Send Invite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewsPage;
