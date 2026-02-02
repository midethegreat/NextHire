
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Play, Clock, Search, 
  ChevronRight, CheckCircle2, Lock, Zap, Book, Monitor, 
  ArrowLeft, Terminal, ShieldCheck, CreditCard, 
  X, Volume2, Maximize2, Download, 
  FileText, Shield, RefreshCw, ChevronLeft as ChevronLeftIcon,
  Trophy, Share2, Award, Sparkles, Plus, Users, BarChart3
} from 'lucide-react';
import { UserRole } from '../types';

interface Course {
  id: string;
  title: string;
  instructor: string;
  category: 'Frontend' | 'Backend' | 'Web3' | 'Systems';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  thumbnail: string;
  isEnrolled: boolean;
  isPremium?: boolean;
  price?: number;
  progress?: number;
  badgeId: string;
  badgeName: string;
  badgeDescription: string;
  description: string;
  modules: string[];
  studentsAudited?: number;
  revenue?: number;
}

const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Advanced Rust Memory Safety',
    instructor: 'Jane Doe',
    category: 'Systems',
    level: 'Advanced',
    duration: '12h 45m',
    thumbnail: 'https://images.unsplash.com/photo-1629904853716-f0bc54ea4813?q=80&w=2670&auto=format&fit=crop',
    isEnrolled: true,
    progress: 45,
    badgeId: 'badge-rust-systems',
    badgeName: 'Systems Architect',
    badgeDescription: 'Verified mastery in memory safety and low-level engineering.',
    description: 'Master the borrow checker, lifetimes, and unsafe Rust for systems engineering.',
    modules: ['Introduction to Ownership', 'Lifetimes & Borrows', 'The Unsafe Keyword', 'Building a Thread-safe Queue'],
    studentsAudited: 1240,
    revenue: 0
  },
  {
    id: 'c2',
    title: 'Mastering Framer Motion 3D',
    instructor: 'Alex Rivera',
    category: 'Frontend',
    level: 'Intermediate',
    duration: '8h 20m',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
    isEnrolled: false,
    isPremium: true,
    price: 15000,
    badgeId: 'badge-framer-3d',
    badgeName: 'UI Maestro',
    badgeDescription: 'Expert in high-performance web animations and spatial design.',
    description: 'Create high-performance web animations and interactive 3D UI experiences.',
    modules: ['Motion Fundamentals', 'Layout Animations', 'Three.js Integration', 'Physics-based UI'],
    studentsAudited: 856,
    revenue: 12840000
  }
];

const CoursePlayer: React.FC<{ course: Course; onBack: () => void }> = ({ course, onBack }) => {
  const [activeModule, setActiveModule] = useState(0);
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [isAutoProgressing, setIsAutoProgressing] = useState(false);
  const [showCompletionOverlay, setShowCompletionOverlay] = useState(false);

  const isLastModule = activeModule === course.modules.length - 1;

  const handleNext = () => {
    if (!completedModules.includes(activeModule)) {
      setCompletedModules([...completedModules, activeModule]);
    }
    
    if (!isLastModule) {
      setIsAutoProgressing(true);
      setTimeout(() => {
        setActiveModule(activeModule + 1);
        setIsAutoProgressing(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1000);
    } else {
      setShowCompletionOverlay(true);
    }
  };

  const handlePrev = () => {
    if (activeModule > 0) {
      setActiveModule(activeModule - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col animate-in fade-in duration-500 overflow-hidden text-gray-100">
      <header className="h-16 border-b border-white/5 bg-[#0f0f0f] px-4 md:px-6 flex items-center justify-between shrink-0">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Exit
        </button>
        <div className="flex-1 px-4 truncate">
          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest truncate block">{course.title}</span>
        </div>
        <div className="flex items-center gap-2">
           <span className="hidden sm:block text-[9px] font-black text-gray-600 uppercase tracking-widest">Mastery:</span>
           <span className="text-[10px] font-black text-white">{Math.round((completedModules.length / course.modules.length) * 100)}%</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {showCompletionOverlay && (
          <div className="absolute inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in zoom-in-95 duration-500">
            <div className="max-w-md w-full text-center space-y-8">
              <div className="relative">
                <div className="w-32 h-32 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.15)] relative overflow-hidden">
                  <Trophy className="w-16 h-16 text-emerald-500 animate-bounce" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent"></div>
                </div>
                <div className="absolute -top-4 -right-4 animate-pulse"><Sparkles className="text-amber-400 w-8 h-8" /></div>
                <div className="absolute -bottom-4 -left-4 animate-pulse delay-150"><Sparkles className="text-emerald-400 w-6 h-6" /></div>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Course Mastered</h2>
                <p className="text-gray-500 text-sm font-medium">You have successfully cleared all modules of <b>{course.title}</b>.</p>
              </div>

              <div className="bg-[#111] border border-emerald-500/20 p-8 rounded-[40px] space-y-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:rotate-12 transition-transform"><Award className="w-24 h-24 text-emerald-500" /></div>
                <div className="flex items-center gap-5 text-left relative z-10">
                  <div className="w-16 h-16 bg-emerald-500 text-black rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/20">
                    <Award className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Badge Issued</p>
                    <h4 className="text-xl font-black text-white uppercase tracking-tight leading-none">{course.badgeName}</h4>
                    <p className="text-[9px] text-gray-500 uppercase font-bold mt-2">{course.badgeDescription}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={onBack}
                  className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
                >
                  Confirm & View In Profile
                </button>
                <button className="w-full bg-white/5 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-2 hover:bg-white/10 transition-colors border border-white/5">
                  <Share2 className="w-4 h-4" /> Share My Proof
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 bg-black flex flex-col overflow-y-auto custom-scrollbar">
          <div className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                   <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Live Lesson</span>
                   {completedModules.includes(activeModule) && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                </div>
                <h1 className="text-xl md:text-3xl font-black text-white uppercase tracking-tighter mb-1 md:mb-2">
                  {isAutoProgressing ? "Switching nodes..." : course.modules[activeModule]}
                </h1>
                <p className="text-gray-500 text-[10px] md:text-sm font-medium uppercase tracking-widest">Audit Conducted by {course.instructor}</p>
              </div>
            </div>
            
            <div className="p-6 md:p-10 bg-[#111] border border-white/5 rounded-[24px] md:rounded-[40px] space-y-8">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-500" /> Operational Directives
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
                  {course.description} Implement the technical patterns for {course.modules[activeModule].toLowerCase()} shown in the briefing.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                   <Download className="w-4 h-4 text-emerald-500" /> Lesson Vault
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group cursor-pointer hover:border-emerald-500/30 transition-all">
                     <div className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                           <FileText className="w-5 h-5" />
                        </div>
                        <div>
                           <p className="text-xs font-black text-white uppercase">Module_{activeModule + 1}_Audit.pdf</p>
                           <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest">Verified Doc</p>
                        </div>
                     </div>
                     <Download className="w-4 h-4 text-gray-700 group-hover:text-emerald-500 transition-colors" />
                  </div>
                  <div className="p-5 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group cursor-pointer hover:border-emerald-500/30 transition-all">
                     <div className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                           <Terminal className="w-5 h-5" />
                        </div>
                        <div>
                           <p className="text-xs font-black text-white uppercase">Source_Package.zip</p>
                           <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest">Project Files</p>
                        </div>
                     </div>
                     <Download className="w-4 h-4 text-gray-700 group-hover:text-emerald-500 transition-colors" />
                  </div>
                </div>
              </div>

              <div className="p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-start gap-4">
                 <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                 <p className="text-[11px] text-emerald-200/60 leading-relaxed font-black uppercase tracking-tight">
                   Activity is logged on the verification chain. Completing this module increments your global talent score.
                 </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="w-full lg:w-[450px] bg-[#0f0f0f] border-t lg:border-t-0 lg:border-l border-white/5 flex flex-col overflow-hidden lg:h-full shrink-0">
           <div className="shrink-0 aspect-video w-full bg-black relative group overflow-hidden">
              {isAutoProgressing ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md z-20">
                   <RefreshCw className="w-8 h-8 text-emerald-500 animate-spin mb-3" />
                   <p className="text-[10px] font-black uppercase text-emerald-500 tracking-[0.2em]">Next Segment Loading...</p>
                </div>
              ) : null}
              <img src={course.thumbnail} className="w-full h-full object-cover opacity-40 blur-[1px]" alt="" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/20 group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-6 h-6 text-black fill-current ml-1" />
                 </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                <div className="flex items-center gap-4">
                  <button className="text-white"><Volume2 className="w-4 h-4" /></button>
                  <div className="flex-1 h-1 bg-white/10 rounded-full relative">
                    <div className="absolute top-0 left-0 h-full bg-emerald-500 w-1/3"></div>
                  </div>
                  <button className="text-white"><Maximize2 className="w-4 h-4" /></button>
                </div>
              </div>
           </div>

           <div className="p-4 md:p-6 border-b border-white/5 shrink-0 flex items-center justify-between bg-white/[0.01]">
              <h3 className="text-[10px] font-black text-white uppercase tracking-widest">Syllabus</h3>
              <div className="flex items-center gap-2">
                 <span className="text-[9px] font-black text-emerald-500/60 uppercase">{activeModule + 1} / {course.modules.length} Nodes</span>
              </div>
           </div>
           
           <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-2 custom-scrollbar">
              {course.modules.map((m, idx) => (
                <button 
                  key={idx}
                  onClick={() => {
                    if (!isAutoProgressing) setActiveModule(idx);
                  }}
                  className={`w-full p-4 rounded-2xl border flex items-center gap-4 transition-all text-left group ${activeModule === idx ? 'bg-emerald-500/10 border-emerald-500/30 shadow-lg' : 'bg-white/5 border-transparent hover:bg-white/[0.08]'}`}
                >
                   <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-[10px] font-black transition-all ${activeModule === idx ? 'bg-emerald-500 text-black' : completedModules.includes(idx) ? 'bg-emerald-500/20 text-emerald-500' : 'bg-white/5 text-gray-500'}`}>
                      {idx + 1}
                   </div>
                   <div className="flex-1 min-w-0">
                      <p className={`text-[11px] font-bold truncate ${activeModule === idx ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>{m}</p>
                      <p className="text-[8px] text-gray-600 font-bold uppercase mt-0.5">Verified Module • 12:45</p>
                   </div>
                   {(completedModules.includes(idx) || idx < activeModule) && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                </button>
              ))}
           </div>

           <div className="p-4 md:p-6 border-t border-white/5 bg-[#0f0f0f] space-y-3">
              <div className="flex gap-3">
                <button 
                  onClick={handlePrev}
                  disabled={activeModule === 0 || isAutoProgressing}
                  className="flex-1 px-4 py-4 bg-white/5 text-gray-400 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all disabled:opacity-30 flex items-center justify-center gap-2 border border-white/5"
                >
                  <ChevronLeftIcon className="w-4 h-4" /> Previous
                </button>
                <button 
                  onClick={handleNext}
                  disabled={isAutoProgressing}
                  className="flex-[2] px-4 py-4 bg-emerald-500 text-black rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
                >
                  {isLastModule ? 'Master Course' : 'Complete & Next'} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

interface AcademyPageProps {
  role?: UserRole;
  initialCourseId?: string | null;
  onClearCourseId?: () => void;
}

const AcademyPage: React.FC<AcademyPageProps> = ({ role = UserRole.STUDENT, initialCourseId, onClearCourseId }) => {
  const [filter, setFilter] = useState<'All' | 'My Learning' | 'Frontend' | 'Systems'>('All');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [showCheckout, setShowCheckout] = useState<Course | null>(null);
  const [paymentStep, setPaymentStep] = useState<'DETAILS' | 'PROCESSING' | 'SUCCESS'>('DETAILS');
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Effect to handle deep linking to a course
  useEffect(() => {
    if (initialCourseId) {
      const course = MOCK_COURSES.find(c => c.id === initialCourseId);
      if (course) {
        if (course.isEnrolled) {
          setActiveCourse(course);
        } else {
           // If not enrolled but linked, show checkout or just enroll if free
           if (course.isPremium) {
             setShowCheckout(course);
           } else {
             setActiveCourse({...course, isEnrolled: true});
           }
        }
      }
      onClearCourseId?.();
    }
  }, [initialCourseId]);

  const isCompany = role === UserRole.COMPANY;

  const filteredCourses = MOCK_COURSES.filter(c => {
    if (filter === 'My Learning') return c.isEnrolled;
    if (filter === 'Frontend') return c.category === 'Frontend';
    if (filter === 'Systems') return c.category === 'Systems';
    return true;
  });

  const handleEnrollAction = (course: Course) => {
    if (isCompany) return; // Companies can't enroll
    if (course.isEnrolled) {
      setActiveCourse(course);
    } else if (course.isPremium) {
      setShowCheckout(course);
      setPaymentStep('DETAILS');
    } else {
      setActiveCourse({...course, isEnrolled: true});
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStep('PROCESSING');
    setTimeout(() => {
      setPaymentStep('SUCCESS');
    }, 2500);
  };

  const completeEnrollment = () => {
    if (showCheckout) {
      setActiveCourse({...showCheckout, isEnrolled: true});
      setShowCheckout(null);
      setPaymentStep('DETAILS');
    }
  };

  if (activeCourse) {
    return <CoursePlayer course={activeCourse} onBack={() => setActiveCourse(null)} />;
  }

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-500 pb-20 overflow-x-hidden">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">
            Academy {isCompany ? <span className="text-emerald-500">Console</span> : <span className="text-emerald-500">Node</span>}
          </h1>
          <p className="text-gray-500 text-xs md:text-sm font-bold uppercase tracking-widest">
            {isCompany ? 'Manage technical syllabi and monitor performance metrics.' : 'Master verified technical modules and earn unique professional badges.'}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {isCompany && (
             <button 
               onClick={() => setShowUploadModal(true)}
               className="bg-emerald-500 text-black px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
             >
               <Plus className="w-4 h-4" /> Upload Course
             </button>
          )}
          <div className="relative group w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-emerald-500" />
            <input 
              type="text" 
              placeholder="Search curricula..." 
              className="w-full bg-[#111] border border-white/5 rounded-2xl py-2.5 pl-12 pr-4 text-[10px] text-white outline-none focus:border-emerald-500/50 transition-all font-bold"
            />
          </div>
        </div>
      </header>

      {/* Company Analytics Row */}
      {isCompany && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] shadow-2xl">
              <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500"><Users className="w-6 h-6" /></div>
                 <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Total Students Audited</p>
              </div>
              <p className="text-3xl font-black text-white">2,096</p>
           </div>
           <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] shadow-2xl">
              <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500"><Monitor className="w-6 h-6" /></div>
                 <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Active Lessons</p>
              </div>
              <p className="text-3xl font-black text-white">8</p>
           </div>
           <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] shadow-2xl">
              <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500"><BarChart3 className="w-6 h-6" /></div>
                 <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Generated Yield (NGN)</p>
              </div>
              <p className="text-3xl font-black text-emerald-500">12.8M</p>
           </div>
        </div>
      )}

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mx-1">
        {filteredCourses.map(course => (
          <div 
            key={course.id} 
            onClick={() => handleEnrollAction(course)}
            className="bg-[#111] border border-white/5 rounded-[32px] md:rounded-[44px] overflow-hidden hover:border-emerald-500/40 transition-all duration-500 group flex flex-col h-full shadow-2xl cursor-pointer"
          >
             <div className="relative h-40 md:h-52 overflow-hidden shrink-0">
                <img src={course.thumbnail} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/10 to-transparent"></div>
                
                <div className="absolute top-4 right-4">
                   {course.isPremium ? (
                      <span className="px-2 py-1 bg-amber-500 text-black text-[8px] font-black uppercase rounded-lg shadow-xl">Elite Module</span>
                   ) : (
                      <span className="px-2 py-1 bg-white/10 backdrop-blur-md text-white text-[8px] font-black uppercase rounded-lg border border-white/10">Free Access</span>
                   )}
                </div>

                <div className="absolute bottom-4 left-4 flex gap-2">
                   <span className="px-2 py-1 bg-black/80 backdrop-blur-lg text-emerald-500 text-[7px] font-black uppercase rounded-md border border-white/5">{course.category}</span>
                </div>
             </div>
             
             <div className="p-6 md:p-10 space-y-4 md:space-y-5 flex-1 flex flex-col">
                <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-emerald-500 transition-colors uppercase tracking-tighter leading-tight">{course.title}</h3>
                <p className="text-gray-500 text-[11px] md:text-xs font-medium leading-relaxed line-clamp-2 uppercase tracking-wide">{course.description}</p>
                
                {isCompany ? (
                  <div className="pt-4 border-t border-white/5 space-y-3">
                     <div className="flex justify-between items-center">
                        <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Audited</span>
                        <span className="text-xs font-black text-white">{course.studentsAudited?.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Revenue</span>
                        <span className="text-xs font-black text-emerald-500">₦{course.revenue?.toLocaleString()}</span>
                     </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4 pt-2">
                     <div className="flex items-center gap-1.5 text-[9px] text-gray-500 font-bold uppercase tracking-widest">
                        <Clock className="w-3 h-3 text-emerald-500/40" /> {course.duration}
                     </div>
                     <div className="flex items-center gap-1.5 text-[9px] text-gray-500 font-bold uppercase tracking-widest">
                        <Award className="w-3 h-3 text-emerald-500/40" /> Unique Badge
                     </div>
                  </div>
                )}

                {!isCompany && (
                  <div className="pt-4 mt-auto">
                     <button className={`w-full py-4 md:py-5 rounded-xl md:rounded-[24px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-2xl ${
                        course.isEnrolled ? 'bg-white/5 text-white border border-white/10' : 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-emerald-500/10'
                     }`}>
                        {course.isEnrolled ? <><Zap className="w-3.5 h-3.5" /> Resume Audit</> : <Play className="w-3.5 h-3.5" />}
                        {!course.isEnrolled && (course.isPremium ? `Unlock (₦${course.price?.toLocaleString()})` : `Start Learning`)}
                     </button>
                  </div>
                )}
             </div>
          </div>
        ))}
      </div>

      {/* Enroll Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={() => paymentStep !== 'PROCESSING' && setShowCheckout(null)}></div>
          <div className="bg-[#0c0c0c] border border-white/10 rounded-[32px] md:rounded-[48px] w-full max-w-lg relative animate-in zoom-in-95 duration-300 shadow-2xl overflow-hidden">
            {paymentStep === 'DETAILS' && (
              <div className="p-8 sm:p-12 space-y-8">
                <header className="flex justify-between items-center">
                   <div className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-emerald-500" />
                      <span className="text-xs font-black uppercase tracking-widest text-white">Elite Settlement</span>
                   </div>
                   <button onClick={() => setShowCheckout(null)} className="text-gray-500 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
                </header>
                <div className="space-y-6">
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Access Pass</p>
                      <p className="text-sm font-black text-white uppercase truncate max-w-[150px]">{showCheckout.title}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-3xl font-black text-emerald-500">₦{showCheckout.price?.toLocaleString()}</p>
                    </div>
                  </div>
                  <form onSubmit={handlePaymentSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-gray-600 uppercase tracking-widest ml-1">Card Details</label>
                      <div className="relative">
                        <input required type="text" placeholder="5399 **** **** ****" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 text-sm text-white font-black tracking-widest focus:border-emerald-500/50 outline-none" />
                        <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700" />
                      </div>
                    </div>
                    <button type="submit" className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl transition-all mt-4">Authenticate & Pay</button>
                  </form>
                </div>
              </div>
            )}
            {paymentStep === 'PROCESSING' && (
              <div className="p-20 text-center space-y-8 animate-in fade-in zoom-in-95">
                <RefreshCw className="w-12 h-12 text-emerald-500 animate-spin mx-auto" />
                <h3 className="text-xl font-black text-white uppercase tracking-tighter">Validating Ledger</h3>
              </div>
            )}
            {paymentStep === 'SUCCESS' && (
              <div className="p-12 text-center space-y-10">
                 <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                 <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Access Issued</h3>
                 <button onClick={completeEnrollment} className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px]">Launch Technical Node</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Simple Upload Trigger for Companies */}
      {showUploadModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={() => setShowUploadModal(false)}></div>
           <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-xl p-8 sm:p-12 relative animate-in zoom-in-95 duration-300">
              <button onClick={() => setShowUploadModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-8">Course Deployment</h2>
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">Curricula Title</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none" placeholder="e.g. Solidity Security Audit" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <select className="bg-[#1a1a1a] border border-white/10 rounded-2xl py-4 px-5 text-xs text-white outline-none">
                       <option>Frontend</option>
                       <option>Backend</option>
                       <option>Systems</option>
                    </select>
                    <input type="number" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none" placeholder="Price (NGN)" />
                 </div>
                 <button onClick={() => setShowUploadModal(false)} className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl shadow-emerald-500/20">Launch Module</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AcademyPage;
