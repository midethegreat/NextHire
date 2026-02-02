
import React, { useState } from 'react';
import { 
  Building2, 
  Globe, 
  Linkedin, 
  Twitter, 
  MapPin, 
  Edit3, 
  Camera, 
  Plus, 
  X, 
  Check, 
  Eye, 
  Briefcase, 
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';

const CompanyProfilePage: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  
  const [profile, setProfile] = useState({
    name: 'TechFlow Inc.',
    logo: 'TF',
    industry: 'Cloud Infrastructure & SaaS',
    description: 'We build next-generation distributed systems for the modern enterprise. Scaling talent globally through proof-based verification.',
    website: 'techflow.io',
    linkedin: 'linkedin.com/company/techflow',
    twitter: 'twitter.com/techflow_hq',
    location: 'Lagos, Nigeria (Hybrid)',
    techStack: ['Rust', 'Kubernetes', 'Go', 'React', 'TypeScript', 'PostgreSQL'],
  });

  const [newTag, setNewTag] = useState('');

  const addTag = () => {
    if (newTag && !profile.techStack.includes(newTag)) {
      setProfile({...profile, techStack: [...profile.techStack, newTag]});
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setProfile({...profile, techStack: profile.techStack.filter(t => t !== tag)});
  };

  const Modal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose}></div>
      <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-2xl p-8 sm:p-12 relative animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>
        <h3 className="text-2xl font-black text-white mb-8">{title}</h3>
        {children}
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-white">Company <span className="text-emerald-500">Profile</span></h1>
          <p className="text-gray-500">How your brand appears to the verified talent pool.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowPreview(true)}
            className="bg-white/5 border border-white/10 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white/10"
          >
            <Eye className="w-4 h-4" /> Preview Public
          </button>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
              isEditing ? 'bg-emerald-500 text-black' : 'bg-white/5 border border-white/10 text-white'
            }`}
          >
            {isEditing ? <Check className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          {/* Logo & Basic Identity */}
          <div className="bg-[#111] border border-white/5 p-10 rounded-[48px] text-center relative overflow-hidden group shadow-2xl">
            <div className="relative inline-block mb-8">
              <div className="w-32 h-32 rounded-[40px] bg-gradient-to-tr from-emerald-600 to-green-400 p-1 group-hover:rotate-6 transition-transform">
                <div className="w-full h-full rounded-[38px] bg-[#0a0a0a] flex items-center justify-center text-4xl font-black text-emerald-500">
                  {profile.logo}
                </div>
              </div>
              <button className="absolute -bottom-2 -right-2 p-3 bg-emerald-500 rounded-2xl text-black shadow-xl hover:scale-110 transition-transform">
                <Camera className="w-5 h-5" />
              </button>
            </div>
            {isEditing ? (
              <input 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center text-white font-black mb-2 outline-none focus:border-emerald-500/50"
                value={profile.name}
                onChange={e => setProfile({...profile, name: e.target.value})}
              />
            ) : (
              <h2 className="text-2xl font-black text-white mb-2">{profile.name}</h2>
            )}
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{profile.industry}</p>
          </div>

          {/* Contact Links */}
          <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] space-y-6">
            <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 px-2">Online Presence</h3>
            <div className="space-y-4">
               <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-transparent hover:border-emerald-500/20 transition-all">
                  <Globe className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs text-white font-bold">{profile.website}</span>
               </div>
               <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-transparent hover:border-emerald-500/20 transition-all">
                  <Linkedin className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs text-white font-bold">LinkedIn</span>
               </div>
               <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-transparent hover:border-emerald-500/20 transition-all">
                  <Twitter className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs text-white font-bold">@techflow_hq</span>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          {/* Main Info */}
          <div className="bg-[#111] border border-white/5 p-10 rounded-[48px] space-y-10">
            <section>
              <h3 className="text-xl font-black text-white mb-6">About the Company</h3>
              {isEditing ? (
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white h-40 outline-none focus:border-emerald-500/50 resize-none"
                  value={profile.description}
                  onChange={e => setProfile({...profile, description: e.target.value})}
                />
              ) : (
                <p className="text-gray-500 leading-relaxed font-medium">{profile.description}</p>
              )}
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section>
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Location</h4>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                   <MapPin className="w-4 h-4 text-emerald-500" />
                   {isEditing ? (
                     <input 
                      className="bg-transparent text-xs text-white font-bold outline-none flex-1"
                      value={profile.location}
                      onChange={e => setProfile({...profile, location: e.target.value})}
                     />
                   ) : (
                     <span className="text-xs text-white font-bold">{profile.location}</span>
                   )}
                </div>
              </section>
              <section>
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Verification Status</h4>
                <div className="flex items-center gap-3 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
                   <ShieldCheck className="w-4 h-4 text-emerald-500" />
                   <span className="text-[10px] text-emerald-500 font-black uppercase">Verified Corporate Entity</span>
                </div>
              </section>
            </div>

            <section>
              <h3 className="text-xl font-black text-white mb-6">Primary Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                 {profile.techStack.map(tag => (
                   <span key={tag} className="px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/10 rounded-2xl text-[11px] text-emerald-500 font-black flex items-center gap-2 group transition-all">
                      {tag}
                      {isEditing && (
                        <button onClick={() => removeTag(tag)} className="text-emerald-500/40 hover:text-red-500">
                          <X className="w-3 h-3" />
                        </button>
                      )}
                   </span>
                 ))}
                 {isEditing && (
                   <div className="flex items-center gap-2">
                     <input 
                      type="text" 
                      placeholder="Add Tech..." 
                      className="bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-2.5 text-[11px] text-white outline-none focus:border-emerald-500/50"
                      value={newTag}
                      onChange={e => setNewTag(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && addTag()}
                     />
                     <button onClick={addTag} className="p-2.5 bg-emerald-500 text-black rounded-xl">
                       <Plus className="w-4 h-4" />
                     </button>
                   </div>
                 )}
              </div>
            </section>
          </div>

          {/* Hiring Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] text-center">
               <p className="text-2xl font-black text-white">24</p>
               <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">Challenges Won</p>
            </div>
            <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] text-center">
               <p className="text-2xl font-black text-white">8</p>
               <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">Hires Made</p>
            </div>
            <div className="bg-[#111] border border-white/5 p-8 rounded-[40px] text-center">
               <p className="text-2xl font-black text-white">4.9</p>
               <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">Talent Rating</p>
            </div>
          </div>
        </div>
      </div>

      {showPreview && (
        <Modal title="Public Profile Preview" onClose={() => setShowPreview(false)}>
          <div className="space-y-10">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center text-3xl font-black text-black">
                {profile.logo}
              </div>
              <div>
                <h4 className="text-2xl font-black text-white">{profile.name}</h4>
                <p className="text-sm text-emerald-500 font-medium">{profile.industry}</p>
                <div className="flex items-center gap-3 text-gray-500 text-[10px] mt-2 font-bold uppercase">
                  <MapPin className="w-3 h-3" /> {profile.location}
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-base leading-relaxed">{profile.description}</p>
            <div>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4">Core Technology</p>
              <div className="flex flex-wrap gap-2">
                {profile.techStack.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-[10px] text-gray-400 font-bold">{tag}</span>
                ))}
              </div>
            </div>
            <button className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-500/20">
              Apply to Challenges
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CompanyProfilePage;
