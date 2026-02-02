
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Camera, 
  Plus, 
  X, 
  Check, 
  Globe, 
  Github, 
  Linkedin, 
  User, 
  Mail, 
  MapPin, 
  Briefcase,
  Link as LinkIcon,
  Trash2
} from 'lucide-react';

interface EditProfilePageProps {
  onBack: () => void;
}

const EditProfilePage: React.FC<EditProfilePageProps> = ({ onBack }) => {
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    title: 'Senior Frontend Engineer',
    bio: 'Passionate about building high-performance web applications and crafting beautiful user experiences. Top 5% contributor at NextHire Labs.',
    location: 'San Francisco, CA',
    email: 'alex.j@example.com',
    github: 'github.com/alexj',
    linkedin: 'linkedin.com/in/alexj',
    website: 'alexjohnson.dev',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Rust', 'Node.js', 'GraphQL'],
    portfolio: [
      { name: 'DeFi Dashboard', url: 'https://demo.alexj.dev/defi' },
      { name: 'E-commerce API', url: 'https://github.com/alexj/api-core' }
    ]
  });

  const [newSkill, setNewSkill] = useState('');
  const [newLink, setNewLink] = useState({ name: '', url: '' });
  const [isSaving, setIsSaving] = useState(false);

  const addSkill = () => {
    if (newSkill && !profile.skills.includes(newSkill)) {
      setProfile({ ...profile, skills: [...profile.skills, newSkill] });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfile({ ...profile, skills: profile.skills.filter(s => s !== skillToRemove) });
  };

  const addLink = () => {
    if (newLink.name && newLink.url) {
      setProfile({ ...profile, portfolio: [...profile.portfolio, newLink] });
      setNewLink({ name: '', url: '' });
    }
  };

  const removeLink = (idx: number) => {
    setProfile({ ...profile, portfolio: profile.portfolio.filter((_, i) => i !== idx) });
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onBack();
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Profile
        </button>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-8 py-3 bg-emerald-500 text-black rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-emerald-500/10 hover:bg-emerald-400 transition-all min-w-[140px] justify-center"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
          ) : (
            <>
              <Check className="w-4 h-4" /> Save Changes
            </>
          )}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Identity */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 text-center relative overflow-hidden group shadow-2xl">
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-emerald-600 to-green-400 p-1">
                <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center text-4xl font-bold text-emerald-500 overflow-hidden">
                  AJ
                </div>
              </div>
              <button className="absolute bottom-0 right-0 p-3 bg-emerald-500 rounded-2xl text-black shadow-xl hover:scale-110 transition-transform">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1 text-left block">Display Name</label>
                <input 
                  type="text" 
                  value={profile.name}
                  onChange={e => setProfile({...profile, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-white text-sm outline-none focus:border-emerald-500/50"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1 text-left block">Professional Title</label>
                <input 
                  type="text" 
                  value={profile.title}
                  onChange={e => setProfile({...profile, title: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-white text-sm outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 space-y-6">
            <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Connect Profiles</h3>
            <div className="space-y-4">
              <div className="relative group">
                <Github className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
                <input 
                  type="text" 
                  value={profile.github}
                  onChange={e => setProfile({...profile, github: e.target.value})}
                  placeholder="github.com/..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-xs text-white outline-none focus:border-emerald-500/50"
                />
              </div>
              <div className="relative group">
                <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
                <input 
                  type="text" 
                  value={profile.linkedin}
                  onChange={e => setProfile({...profile, linkedin: e.target.value})}
                  placeholder="linkedin.com/in/..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-xs text-white outline-none focus:border-emerald-500/50"
                />
              </div>
              <div className="relative group">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
                <input 
                  type="text" 
                  value={profile.website}
                  onChange={e => setProfile({...profile, website: e.target.value})}
                  placeholder="yourportfolio.dev"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-xs text-white outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Form Details */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#111] border border-white/5 rounded-[40px] p-8 sm:p-10 space-y-10 shadow-2xl">
            <section className="space-y-4">
              <h3 className="text-xl font-black text-white">Professional Bio</h3>
              <textarea 
                value={profile.bio}
                onChange={e => setProfile({...profile, bio: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white h-40 outline-none focus:border-emerald-500/50 resize-none leading-relaxed"
                placeholder="Describe your technical journey and what you excel at..."
              />
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="space-y-4">
                <h3 className="text-xl font-black text-white">Location</h3>
                <div className="relative group">
                  <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  <input 
                    type="text" 
                    value={profile.location}
                    onChange={e => setProfile({...profile, location: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white outline-none focus:border-emerald-500/50"
                    placeholder="City, Country"
                  />
                </div>
              </section>
              <section className="space-y-4">
                <h3 className="text-xl font-black text-white">Contact Email</h3>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  <input 
                    type="email" 
                    value={profile.email}
                    onChange={e => setProfile({...profile, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white outline-none focus:border-emerald-500/50"
                    placeholder="you@example.com"
                  />
                </div>
              </section>
            </div>

            <section className="space-y-6">
              <h3 className="text-xl font-black text-white">Portfolio Showcase</h3>
              <div className="space-y-4">
                {profile.portfolio.map((link, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-2xl group">
                    <div className="flex-1">
                      <p className="text-xs font-bold text-white">{link.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{link.url}</p>
                    </div>
                    <button 
                      onClick={() => removeLink(idx)}
                      className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                
                <div className="p-6 border border-dashed border-white/10 rounded-2xl space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Project Name (e.g. My Portfolio)" 
                      className="bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-emerald-500/50"
                      value={newLink.name}
                      onChange={e => setNewLink({...newLink, name: e.target.value})}
                    />
                    <input 
                      type="text" 
                      placeholder="URL (https://...)" 
                      className="bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-emerald-500/50"
                      value={newLink.url}
                      onChange={e => setNewLink({...newLink, url: e.target.value})}
                    />
                  </div>
                  <button 
                    onClick={addLink}
                    className="flex items-center justify-center gap-2 w-full py-2 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    <Plus className="w-4 h-4" /> Add Link
                  </button>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h3 className="text-xl font-black text-white">Skill Set</h3>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map(skill => (
                  <span key={skill} className="px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/10 rounded-2xl text-[11px] text-emerald-500 font-black flex items-center gap-2 group transition-all">
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="text-emerald-500/40 hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    placeholder="Add Skill..." 
                    className="bg-[#0a0a0a] border border-white/10 rounded-2xl px-5 py-2.5 text-[11px] text-white outline-none focus:border-emerald-500/50"
                    value={newSkill}
                    onChange={e => setNewSkill(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addSkill()}
                  />
                  <button onClick={addSkill} className="p-2.5 bg-emerald-500 text-black rounded-xl hover:bg-emerald-400 transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfilePage;
