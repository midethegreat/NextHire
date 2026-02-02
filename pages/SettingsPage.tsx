
import React, { useState } from 'react';
import { 
  Shield, 
  Bell, 
  Lock, 
  UserX, 
  ChevronRight, 
  Eye,
  EyeOff,
  ShieldAlert,
  X
} from 'lucide-react';

interface SettingsPageProps {
  onDeleteAccount: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ onDeleteAccount }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  
  const [toggles, setToggles] = useState({
    twoFactor: true,
    emailNotif: true,
    pushNotif: true,
    marketing: false
  });

  const handleToggle = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingPassword(true);
    setTimeout(() => {
      setIsSavingPassword(false);
      setShowPasswordModal(false);
    }, 1500);
  };

  const handleDeleteAccount = () => {
    if (!confirmPassword) return;
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setShowDeleteModal(false);
      onDeleteAccount();
    }, 2000);
  };

  const UniqueToggle = ({ active, onClick }: { active: boolean, onClick: () => void }) => (
    <button 
      onClick={onClick}
      className={`group relative w-12 h-6 rounded-full transition-all duration-300 shrink-0 ${
        active ? 'bg-emerald-500' : 'bg-[#222]'
      }`}
    >
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-sm ${
        active ? 'left-7' : 'left-1'
      }`} />
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <header>
        <h1 className="text-3xl font-black text-white mb-1 tracking-tight uppercase">Settings</h1>
        <p className="text-sm md:text-base text-gray-500 font-medium">Manage your professional credentials and account security.</p>
      </header>

      <div className="space-y-6">
        <div className="bg-[#111] border border-white/5 rounded-[32px] overflow-hidden shadow-2xl">
          <div className="p-6 sm:p-8 border-b border-white/5 bg-white/[0.01]">
            <h3 className="text-lg font-black text-white flex items-center gap-3 uppercase tracking-tighter">
              <Shield className="w-5 h-5 text-emerald-500" /> Account Security
            </h3>
          </div>
          <div className="p-6 sm:p-8 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-white mb-0.5 uppercase tracking-tight">Two-Factor Auth</p>
                <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Secures login via mobile authenticator</p>
              </div>
              <UniqueToggle 
                active={toggles.twoFactor} 
                onClick={() => handleToggle('twoFactor')} 
              />
            </div>
            
            <div 
              onClick={() => setShowPasswordModal(true)}
              className="flex items-center justify-between pt-8 border-t border-white/5 group cursor-pointer"
            >
              <div>
                <p className="text-sm font-bold text-white group-hover:text-emerald-500 transition-colors mb-0.5 uppercase tracking-tight">Update Password</p>
                <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Last updated 92 days ago</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/10 transition-all">
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-emerald-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#111] border border-white/5 rounded-[32px] overflow-hidden shadow-2xl">
          <div className="p-6 sm:p-8 border-b border-white/5 bg-white/[0.01]">
            <h3 className="text-lg font-black text-white flex items-center gap-3 uppercase tracking-tighter">
              <Bell className="w-5 h-5 text-emerald-500" /> Notifications
            </h3>
          </div>
          <div className="p-6 sm:p-8 space-y-8">
             <div className="flex items-center justify-between gap-4">
               <div>
                 <p className="text-sm font-bold text-white mb-0.5 uppercase tracking-tight">Email Alerts</p>
                 <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Results, payouts, and challenges</p>
               </div>
               <UniqueToggle 
                 active={toggles.emailNotif} 
                 onClick={() => handleToggle('emailNotif')} 
               />
             </div>
             
             <div className="flex items-center justify-between pt-8 border-t border-white/5 gap-4">
               <div>
                 <p className="text-sm font-bold text-white mb-0.5 uppercase tracking-tight">In-App Push</p>
                 <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Direct messages and requests</p>
               </div>
               <UniqueToggle 
                 active={toggles.pushNotif} 
                 onClick={() => handleToggle('pushNotif')} 
               />
             </div>
          </div>
        </div>

        <div className="bg-red-500/[0.02] border border-red-500/10 rounded-[32px] overflow-hidden shadow-xl shadow-red-500/5">
          <div className="p-6 sm:p-8 border-b border-red-500/10 bg-red-500/[0.03]">
            <h3 className="text-lg font-black text-red-500 flex items-center gap-3 uppercase tracking-tighter">
              <UserX className="w-5 h-5" /> Danger Zone
            </h3>
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-medium text-gray-500 mb-8 leading-relaxed max-w-md">Deactivating your account will permanently purge your verified talent score and earned badges.</p>
            <button 
              onClick={() => {
                setConfirmPassword('');
                setShowDeleteModal(true);
              }}
              className="w-full sm:w-auto px-8 py-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-xl"
            >
              Delete My Account
            </button>
          </div>
        </div>
      </div>

      {showPasswordModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={() => !isSavingPassword && setShowPasswordModal(false)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-md p-8 sm:p-12 relative animate-in zoom-in-95 duration-300 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
            <button onClick={() => setShowPasswordModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-all" disabled={isSavingPassword}>
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-tighter">Update Password</h3>
            <form onSubmit={handlePasswordUpdate} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Current Password</label>
                <input required type="password" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">New Password</label>
                <input required type="password" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none" placeholder="••••••••" />
              </div>
              <button 
                type="submit" 
                disabled={isSavingPassword}
                className="w-full bg-emerald-500 text-black py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl shadow-emerald-500/20 transition-all hover:bg-emerald-400"
              >
                {isSavingPassword ? <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin mx-auto"></div> : 'Confirm New Password'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={() => !isDeleting && setShowDeleteModal(false)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[40px] w-full max-w-md p-8 sm:p-12 text-center animate-in zoom-in-95 duration-300 shadow-2xl relative overflow-hidden">
            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShieldAlert className="w-10 h-10 text-red-500" />
            </div>
            
            <h3 className="text-2xl font-black text-white mb-2 tracking-tight uppercase">Verify Identity</h3>
            <p className="text-sm text-gray-500 mb-8 leading-relaxed font-medium px-2">
              To proceed with account deletion, please enter your current account password to verify ownership.
            </p>

            <div className="space-y-6 text-left mb-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                  <input 
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-sm text-white focus:outline-none focus:border-red-500/50 transition-all"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleDeleteAccount}
                disabled={!confirmPassword || isDeleting}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all shadow-xl ${
                  confirmPassword && !isDeleting 
                    ? 'bg-red-500 text-white hover:bg-red-600 shadow-red-500/10' 
                    : 'bg-white/5 text-gray-600 cursor-not-allowed'
                }`}
              >
                {isDeleting ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto"></div>
                ) : (
                  'Confirm Permanent Deletion'
                )}
              </button>
              <button 
                onClick={() => setShowDeleteModal(false)} 
                disabled={isDeleting}
                className="w-full bg-white/5 text-gray-400 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-white/10 transition-colors disabled:opacity-50"
              >
                Cancel Action
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
