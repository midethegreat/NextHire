
import React from 'react';
import { ShieldCheck, Code2, Users, ArrowRight, Zap, Trophy, TrendingUp, Briefcase, CheckCircle2, Layout, UserCheck } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen selection:bg-emerald-500/30 overflow-x-hidden font-sans text-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shrink-0">
              <Code2 className="text-black w-5 h-5" />
            </div>
            <span className="text-lg sm:text-xl font-black tracking-tighter">NextHire<span className="text-emerald-500">Labs</span></span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-widest text-gray-500">
            <a href="#" className="hover:text-emerald-500 transition-colors">Home</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">For Students</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">For Companies</a>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onLogin} className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-all">Log In</button>
            <button onClick={onGetStarted} className="bg-emerald-500 text-black px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 md:pt-56 md:pb-40 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] sm:text-xs font-black uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verify your skills today</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter leading-tight text-white uppercase">
              NextHire Labs
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl max-w-xl leading-relaxed font-medium">
              Hiring talent based on <span className="text-emerald-500 font-black">proof</span>, not claims. The modern platform for verified skill assessments.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button onClick={onGetStarted} className="w-full sm:w-auto bg-emerald-500 text-black px-10 py-5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20">
                Get Started
              </button>
              <button className="w-full sm:w-auto bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                View Demo
              </button>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-gray-800" />
                ))}
              </div>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Trusted by 500+ tech companies</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-[#111] border border-white/10 rounded-[48px] p-4 shadow-2xl overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop" className="w-full h-auto rounded-[40px] opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000" alt="Dashboard Preview" />
               <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-[85%]">
                 <div className="bg-[#0f0f0f] border border-emerald-500/20 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-4 animate-in slide-in-from-bottom-4 duration-1000">
                    <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20">
                       <CheckCircle2 className="text-black w-7 h-7" />
                    </div>
                    <div>
                       <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Status</p>
                       <p className="text-white font-black text-sm uppercase tracking-tight">Full Stack Assessment Passed</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-[#0e0e0e] py-24 sm:py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-20 space-y-4">
            <p className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">Process</p>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter">A simple, transparent process</h2>
            <p className="text-gray-500 text-sm sm:text-base font-medium max-w-2xl mx-auto uppercase tracking-wide">We verify skills so you don't have to guess. Three steps to your next hire.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: '1. Verify', desc: 'Students complete real-world coding challenges and assessments designed by industry experts.', color: 'text-emerald-500' },
              { icon: Layout, title: '2. Showcase', desc: 'Proof of work is automatically verified and added to student profiles as immutable badges.', color: 'text-emerald-400' },
              { icon: Briefcase, title: '3. Hire', desc: 'Companies filter and hire candidates based on actual code quality and assessment results.', color: 'text-emerald-300' },
            ].map((step, i) => (
              <div key={i} className="p-8 sm:p-12 bg-[#111] border border-white/5 rounded-[40px] group hover:border-emerald-500/30 transition-all shadow-2xl h-full flex flex-col">
                <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 ${step.color} group-hover:scale-110 transition-transform shadow-lg shadow-black/40`}>
                  <step.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black mb-4 text-white uppercase tracking-tight">{step.title}</h3>
                <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium uppercase tracking-tight">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Everyone Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter">Designed for Everyone</h2>
          </div>

          <div className="space-y-8 md:space-y-12">
            {/* For Students */}
            <div className="bg-[#111] border border-white/5 rounded-[48px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl group/card">
              <div className="p-8 sm:p-16 lg:p-24 flex flex-col justify-center space-y-8">
                <span className="inline-block px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-lg w-fit border border-emerald-500/20">For Students</span>
                <h3 className="text-3xl sm:text-5xl font-black text-white leading-tight uppercase tracking-tighter">Stop writing cover letters. Let your code do the talking.</h3>
                <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium uppercase tracking-tight">Create a profile that stands out. Complete challenges to earn badges and get noticed by top tech companies who value skills over pedigree.</p>
                <ul className="space-y-4">
                  {['Real-world project portfolio', 'Skill-based verification badges', 'Direct invites from recruiters'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-xs text-gray-400 font-black uppercase tracking-widest">
                      <CheckCircle2 className="text-emerald-500 w-4 h-4" /> {item}
                    </li>
                  ))}
                </ul>
                <button onClick={onGetStarted} className="text-emerald-500 text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:underline decoration-emerald-500/30 decoration-2">
                  Start Building Profile <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="h-96 lg:h-auto bg-gray-900 relative overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50 group-hover/card:grayscale-0 group-hover/card:opacity-100 transition-all duration-700" alt="Student coding" />
                 <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#111]/80 md:hidden" />
              </div>
            </div>

            {/* For Companies */}
            <div className="bg-[#111] border border-white/5 rounded-[48px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl group/card">
              <div className="h-96 lg:h-auto bg-gray-900 order-2 lg:order-1 relative overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50 group-hover/card:grayscale-0 group-hover/card:opacity-100 transition-all duration-700" alt="Company meeting" />
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111]/80 md:hidden" />
              </div>
              <div className="p-8 sm:p-16 lg:p-24 flex flex-col justify-center space-y-8 order-1 lg:order-2">
                <span className="inline-block px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-lg w-fit border border-emerald-500/20">For Companies</span>
                <h3 className="text-3xl sm:text-5xl font-black text-white leading-tight uppercase tracking-tighter">Skip the technical screen. We've already done it.</h3>
                <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-medium uppercase tracking-tight">Access a pre-vetted pool of talent. Filter by verified skills, project complexity, and assessment scores to find your perfect match instantly.</p>
                <ul className="space-y-4">
                  {['Filter by language & framework', 'View actual code samples', 'Reduce time-to-hire by 40%'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-xs text-gray-400 font-black uppercase tracking-widest">
                      <CheckCircle2 className="text-emerald-500 w-4 h-4" /> {item}
                    </li>
                  ))}
                </ul>
                <button onClick={onGetStarted} className="text-emerald-500 text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:underline decoration-emerald-500/30 decoration-2">
                  Start Hiring Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0f0f0f] py-32 px-4 sm:px-6 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tighter leading-none">Ready to prove your worth?</h2>
          <p className="text-gray-500 text-lg font-medium max-w-xl mx-auto uppercase tracking-wide">Join thousands of students and companies changing the way hiring works. No more guessing games. Just verified skills.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onGetStarted} className="w-full sm:w-auto bg-emerald-500 text-black px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-500/20">
              Get Started
            </button>
            <button className="w-full sm:w-auto bg-white/5 border border-white/10 text-white px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Code2 className="text-black w-5 h-5" />
              </div>
              <span className="text-lg font-black tracking-tighter uppercase">NextHire<span className="text-emerald-500">Labs</span></span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-[9px] font-black uppercase tracking-widest text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
            </div>
            <p className="text-gray-600 text-[9px] font-black uppercase tracking-widest">© 2024 NextHire Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
