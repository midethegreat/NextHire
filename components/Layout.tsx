
import React, { useState, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Code2, 
  CheckCircle, 
  Wallet, 
  User, 
  LogOut, 
  Menu, 
  Bell,
  Search,
  Award,
  Users,
  FileText,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ArrowDownRight,
  ArrowUpRight,
  RefreshCw,
  Settings,
  BookOpen,
  Calendar,
  Trophy,
  Lock,
  AlertTriangle,
  X,
  ChevronDown
} from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  role: UserRole;
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  isVerified?: boolean;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'kyc' | 'withdrawal' | 'deposit' | 'system';
  isRead: boolean;
}

const Layout: React.FC<LayoutProps> = ({ role, children, activeTab, onTabChange, onLogout, isVerified }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: '2', title: 'Withdrawal Success', message: '₦20,000 has been sent to your Zenith Bank account.', time: '1 hour ago', type: 'withdrawal', isRead: false },
    { id: '3', title: 'Funds Deposited', message: 'Corporate budget top-up of ₦2.5M confirmed.', time: '5 hours ago', type: 'deposit', isRead: true }
  ]);

  // KYC WARNING LOGIC
  const [showKycWarning, setShowKycWarning] = useState(false);
  const [kycProgress, setKycProgress] = useState(0);
  const [lastWarningTime, setLastWarningTime] = useState<number>(0);
  const COOLDOWN_MS = 2 * 60 * 1000; // 2 minutes

  useEffect(() => {
    // Show warning to unverified students when navigating to a new tab
    if (!isVerified && role === UserRole.STUDENT) {
      const now = Date.now();
      if (!showKycWarning && (now - lastWarningTime > COOLDOWN_MS)) {
        setShowKycWarning(true);
        setKycProgress(0);
        setLastWarningTime(now);
      }
    }
  }, [activeTab, isVerified, role]);

  useEffect(() => {
    let interval: any;
    if (showKycWarning) {
      interval = window.setInterval(() => {
        setKycProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setShowKycWarning(false), 800);
            return 100;
          }
          return prev + 2; 
        });
      }, 100);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [showKycWarning]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const fixedOverlays = document.querySelectorAll('.fixed.inset-0.z-\\[100\\], .fixed.inset-0.z-\\[150\\], .fixed.inset-0.z-\\[200\\], .fixed.inset-0.z-\\[60\\]');
      if (fixedOverlays.length > 0) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVerified) {
      setShowKycWarning(false);
      setNotifications(prev => [
        { id: 'kyc-success', title: 'Identity Verified', message: 'Your professional audit was successful.', time: 'Just now', type: 'kyc', isRead: false },
        ...prev
      ]);
    }
  }, [isVerified]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleNotifClick = () => {
    onTabChange('notifications');
  };

  const navs = {
    [UserRole.STUDENT]: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, restricted: false },
      { id: 'challenges', label: 'Challenges', icon: Calendar, restricted: false },
      { id: 'hackathons', label: 'Hackathons', icon: Trophy, restricted: false },
      { id: 'academy', label: 'Academy', icon: BookOpen, restricted: false },
      { id: 'messages', label: 'Messages', icon: MessageSquare, restricted: false },
      { id: 'badges', label: 'Badges', icon: Award, restricted: false },
      { id: 'wallet', label: 'Wallet', icon: Wallet, restricted: false },
      { id: 'settings', label: 'Settings', icon: Settings, restricted: false },
    ],
    [UserRole.COMPANY]: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, restricted: false },
      { id: 'challenges', label: 'Challenges', icon: Code2, restricted: false },
      { id: 'talent-pool', label: 'Talent Pool', icon: Users, restricted: false },
      { id: 'hackathons', label: 'Hackathons', icon: Trophy, restricted: false },
      { id: 'messages', label: 'Messages', icon: MessageSquare, restricted: false },
      { id: 'wallet', label: 'Wallet', icon: Wallet, restricted: false },
      { id: 'settings', label: 'Settings', icon: Settings, restricted: false },
    ],
    [UserRole.ADMIN]: [
      { id: 'dashboard', label: 'Admin Dashboard', icon: LayoutDashboard, restricted: false },
      { id: 'talent-pool', label: 'Manage Talent', icon: Users, restricted: false },
      { id: 'messages', label: 'Global Chat', icon: MessageSquare, restricted: false },
      { id: 'settings', label: 'System Settings', icon: Settings, restricted: false },
    ],
    [UserRole.GUEST]: []
  };

  const currentNav = navs[role] || [];
  const isMessagesPage = activeTab === 'messages';

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex text-gray-100 overflow-hidden">
      {/* PERSISTENT KYC WARNING (Top Right) */}
      {showKycWarning && (
        <div className="fixed top-6 right-6 z-[200] w-80 animate-in slide-in-from-right-10 duration-500">
          <div className="bg-[#111] border border-amber-500/20 rounded-2xl p-5 shadow-2xl shadow-black relative overflow-hidden">
            <div className="absolute bottom-0 left-0 h-1 bg-amber-500 transition-all duration-100" style={{ width: `${kycProgress}%` }}></div>
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              </div>
              <button onClick={() => setShowKycWarning(false)} className="text-gray-600 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <h4 className="text-white font-black text-sm uppercase tracking-tight mb-1">KYC Audit Required</h4>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-relaxed">
              Unlock global payouts and high-reward challenges by completing your professional audit.
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">System Check...</span>
              <button 
                onClick={() => { onTabChange('kyc'); setShowKycWarning(false); }} 
                className="text-[9px] font-black text-amber-500 hover:text-amber-400 uppercase tracking-widest"
              >
                Verify Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[45] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 bg-[#0f0f0f] border-r border-white/5 transform transition-all duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'} ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}`}>
        <div className="h-full flex flex-col">
          <div className="h-20 flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-3 cursor-pointer overflow-hidden" onClick={() => onTabChange('dashboard')}>
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
                <Code2 className="text-black w-4 h-4" />
              </div>
              {!isCollapsed && <span className="text-lg font-black tracking-tighter whitespace-nowrap">NextHire<span className="text-emerald-500">Labs</span></span>}
            </div>
            {!isCollapsed && (
              <button onClick={() => setIsCollapsed(true)} className="hidden lg:flex p-1.5 hover:bg-white/5 rounded-lg text-gray-500 transition-all ml-2">
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            {isCollapsed && (
               <button onClick={() => setIsCollapsed(false)} className="hidden lg:flex absolute left-full -ml-3 z-[60] bg-emerald-500 text-black p-1 rounded-full shadow-lg hover:scale-110 transition-all mt-4">
                 <ChevronRight className="w-3 h-3" />
               </button>
            )}
          </div>
          <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
            {currentNav.map((item) => {
              return (
                <button 
                  key={item.id} 
                  onClick={() => { onTabChange(item.id); setSidebarOpen(false); }} 
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all relative group ${
                    activeTab === item.id ? 'bg-emerald-500/10 text-emerald-500' : 'text-gray-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon className={`w-5 h-5 shrink-0 ${activeTab === item.id ? 'text-emerald-500' : ''}`} />
                  {!isCollapsed && (
                    <div className="flex items-center justify-between flex-1">
                      <span className="text-sm font-bold tracking-tight">{item.label}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="p-4 space-y-2 border-t border-white/5 shrink-0">
            <button onClick={onLogout} className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-500/70 hover:text-red-500 hover:bg-red-500/10 transition-all ${isCollapsed ? 'justify-center' : ''}`}>
              <LogOut className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="text-xs font-bold">Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${isCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        <header className="h-20 bg-[#0a0a0a]/80 backdrop-blur-xl shrink-0 z-40 flex items-center justify-between px-6 sm:px-10 border-b border-white/5">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-400 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
          
          {/* Hide global search bar on Messages page */}
          {!isMessagesPage ? (
            <div className="hidden sm:flex items-center gap-3 bg-white/5 px-4 py-2 rounded-2xl border border-white/5 w-64 group focus-within:border-emerald-500/50 transition-all">
              <Search className="w-4 h-4 text-gray-600 group-focus-within:text-emerald-500" />
              <input type="text" placeholder="Search tasks..." className="bg-transparent border-none text-[11px] focus:ring-0 w-full outline-none text-white" />
            </div>
          ) : (
            <div className="hidden sm:block"></div>
          )}

          <div className="flex items-center gap-6">
            <button 
              onClick={handleNotifClick} 
              className={`relative p-2.5 rounded-xl border transition-all ${activeTab === 'notifications' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-white/5 border-white/5 text-gray-500 hover:text-white'}`}
            >
              {isRefreshing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Bell className="w-5 h-5" />}
              {unreadCount > 0 && !isRefreshing && <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#0a0a0a]"></span>}
            </button>
            
            <div className="relative">
              <div 
                className="flex items-center gap-3 cursor-pointer group" 
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              >
                <div className="text-right hidden xs:block">
                  <p className="text-[11px] font-black text-white group-hover:text-emerald-500 transition-colors">Alex Johnson</p>
                  <div className="flex items-center justify-end gap-1">
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{isVerified ? 'Verified Profile' : 'Elite Talent'}</p>
                    <ChevronDown className={`w-2.5 h-2.5 text-gray-600 transition-transform duration-300 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
                  <div className="w-full h-full rounded-[14px] bg-[#0a0a0a] flex items-center justify-center text-[10px] font-black text-emerald-500 uppercase">AJ</div>
                </div>
              </div>

              {isProfileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsProfileDropdownOpen(false)}></div>
                  <div className="absolute right-0 mt-4 w-72 bg-[#111] border border-white/10 rounded-[24px] shadow-2xl py-4 z-50 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/5 mb-2">
                       <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Active Identity Node</p>
                       <p className="text-sm font-black text-white truncate mt-1">alex.j@example.com</p>
                    </div>
                    <div className="py-2">
                      <button 
                        onClick={() => { onTabChange('profile'); setIsProfileDropdownOpen(false); }} 
                        className="w-full flex items-center gap-4 px-6 py-3.5 text-gray-400 hover:text-emerald-500 hover:bg-emerald-500/5 transition-all text-left"
                      >
                        <User className="w-5 h-5 shrink-0" />
                        <span className="text-[12px] font-black uppercase tracking-widest">My Public Profile</span>
                      </button>
                      <button 
                        onClick={() => { onTabChange('settings'); setIsProfileDropdownOpen(false); }} 
                        className="w-full flex items-center gap-4 px-6 py-3.5 text-gray-400 hover:text-emerald-500 hover:bg-emerald-500/5 transition-all text-left"
                      >
                        <Settings className="w-5 h-5 shrink-0" />
                        <span className="text-[12px] font-black uppercase tracking-widest">Global Settings</span>
                      </button>
                    </div>
                    <div className="h-px bg-white/5 mx-4 my-2"></div>
                    <div className="py-2">
                      <button 
                        onClick={() => { onLogout(); setIsProfileDropdownOpen(false); }} 
                        className="w-full flex items-center gap-4 px-6 py-3.5 text-red-500/70 hover:text-red-500 hover:bg-red-500/5 transition-all text-left"
                      >
                        <LogOut className="w-5 h-5 shrink-0" />
                        <span className="text-[12px] font-black uppercase tracking-widest">De-authenticate</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
        {/* Adjusted padding for Messages tab to be full-bleed */}
        <main className={`flex-1 flex flex-col overflow-hidden ${isMessagesPage ? 'p-0' : 'p-6 sm:p-10'}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
