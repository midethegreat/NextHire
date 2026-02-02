
import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Plus, 
  MoreHorizontal, 
  Smile, 
  Paperclip,
  Users,
  Building2,
  ArrowLeft,
  X,
  ShieldCheck,
  CheckCheck,
  UserCircle,
  ImageIcon,
  MoreVertical,
  ChevronRight,
  MessageSquare,
  Search,
  User,
  ExternalLink,
  MapPin,
  Briefcase,
  FileText,
  FileCode,
  Link2,
  Mic
} from 'lucide-react';
import { ApiService } from '../services/api';
import { UserRole } from '../types';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isMe: boolean;
  status: 'sent' | 'delivered' | 'read';
}

interface Chat {
  id: string;
  name: string;
  handle: string;
  title: string;
  type: 'direct' | 'company' | 'team';
  lastMessage: string;
  time: string;
  unread: number;
  online?: boolean;
  role?: UserRole;
  avatar?: string;
  bio?: string;
  location?: string;
}

const MOCK_CHATS: Chat[] = [
  { 
    id: '1', 
    name: 'Kara', 
    handle: '@kara_next', 
    title: 'Senior Community Lead',
    type: 'direct', 
    lastMessage: 'Happy new year, hackers!', 
    time: '04:05 AM', 
    unread: 0, 
    role: UserRole.STUDENT, 
    online: true, 
    location: 'Remote / SF',
    bio: 'Leading community growth at NextHire Labs. Ex-Google, passionate about tech and talent.' 
  },
  { 
    id: '2', 
    name: 'Brooklyn Simmons', 
    handle: '@brooklyn_dev', 
    title: 'Lead UI Architect',
    type: 'direct', 
    lastMessage: 'A digital agency that has fantasies to...', 
    time: '03:16 AM', 
    unread: 0, 
    online: true, 
    role: UserRole.STUDENT, 
    bio: 'Crafting pixel-perfect web experiences.' 
  },
  { id: '3', name: 'Esther Howard', handle: '@esther_h', title: 'Product Manager', type: 'direct', lastMessage: 'Typing...', time: '03:05 AM', unread: 2, online: true, role: UserRole.STUDENT },
];

const INITIAL_MESSAGES_MAP: Record<string, Message[]> = {
  '1': [
    { 
      id: 'm1_1', 
      senderId: 'kara', 
      senderName: 'Kara', 
      text: 'Happy new year, hackers!\n\nWe heard you loud and clear 👂\n\nWith strong builder interest, the Casper Hackathon Qualification Round is extended by one week!\n\n🗓️ New deadline: January 11, 23:59 UTC\n\nHurry up and submit your project to get it in front of the Casper community for voting!', 
      timestamp: '2026/01/06 21:00', 
      isMe: false, 
      status: 'read' 
    },
  ],
};

const DIRECTORY = [
  { id: 'd1', name: 'Marcus Aurelius', handle: '@marcus', role: UserRole.STUDENT, type: 'direct', title: 'Full Stack Engineer' },
  { id: 'd2', name: 'Zoe Walters', handle: '@zoe_codes', role: UserRole.STUDENT, type: 'direct', title: 'Frontend Specialist' },
];

interface MessagesPageProps {
  userRole?: UserRole;
  initialMessageText?: string | null;
}

const MessagesPage: React.FC<MessagesPageProps> = ({ userRole = UserRole.STUDENT, initialMessageText }) => {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [chatHistory, setChatHistory] = useState<Record<string, Message[]>>(INITIAL_MESSAGES_MAP);
  const [newMessage, setNewMessage] = useState(initialMessageText || '');
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [showMiniProfile, setShowMiniProfile] = useState(false);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [activeSidebarTab, setActiveSidebarTab] = useState<'All' | 'Student' | 'Company'>('All');
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMessageText) setNewMessage(initialMessageText);
  }, [initialMessageText]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, selectedChat]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;
    
    const chatId = selectedChat.id;
    const textToSend = newMessage;
    setNewMessage('');
    setShowAttachmentMenu(false);

    const sentMsgResponse = await ApiService.sendMessage(chatId, textToSend);
    const sentMsg: Message = {
      ...sentMsgResponse,
      senderName: 'Alex Johnson',
      status: 'sent'
    };

    setChatHistory(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), sentMsg]
    }));
  };

  const startNewChat = (dirItem: any) => {
    const existing = MOCK_CHATS.find(c => c.id === dirItem.id);
    if (existing) {
      setSelectedChat(existing);
    } else {
      const newChat: Chat = {
        id: dirItem.id,
        name: dirItem.name,
        handle: dirItem.handle || `@${dirItem.name.toLowerCase().replace(' ', '_')}`,
        title: dirItem.title || 'Member',
        type: dirItem.type as any,
        lastMessage: 'Conversation started',
        time: 'Just now',
        unread: 0,
        online: true,
        role: dirItem.role
      };
      setSelectedChat(newChat);
    }
    setShowNewMessageModal(false);
  };

  const currentMessages = selectedChat ? chatHistory[selectedChat.id] || [] : [];
  const filteredChats = MOCK_CHATS.filter(chat => {
    if (activeSidebarTab === 'All') return true;
    if (activeSidebarTab === 'Student') return chat.role === UserRole.STUDENT;
    if (activeSidebarTab === 'Company') return chat.role === UserRole.COMPANY;
    return true;
  });

  const filteredDirectory = DIRECTORY;

  return (
    <div className="flex-1 flex overflow-hidden bg-[#0a0a0a] animate-in fade-in duration-500 h-full">
      
      {/* SIDEBAR */}
      <aside className={`w-full md:w-80 lg:w-[350px] border-r border-white/5 flex flex-col shrink-0 bg-[#0f0f0f] transition-all duration-300 ${selectedChat ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-6 border-b border-white/5 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
               <h2 className="text-2xl font-black text-white uppercase tracking-tighter leading-none">Messages</h2>
               <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Inbox</p>
            </div>
            <button onClick={() => setShowNewMessageModal(true)} className="p-2.5 bg-emerald-500 text-black rounded-xl hover:scale-110 transition-all shadow-lg shadow-emerald-500/20">
               <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
            {['All', 'Student', 'Company'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSidebarTab(tab as any)}
                className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${activeSidebarTab === tab ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/10' : 'text-gray-500 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredChats.map((chat) => (
            <div 
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`px-6 py-5 flex items-center gap-4 cursor-pointer transition-all border-l-4 ${selectedChat?.id === chat.id ? 'bg-emerald-500/[0.04] border-emerald-500' : 'border-transparent hover:bg-white/[0.02]'}`}
            >
              <div className="relative shrink-0">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black border border-white/10 ${chat.type === 'team' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-white/5 text-gray-400'}`}>
                   {chat.avatar ? <img src={chat.avatar} className="w-full h-full rounded-xl object-cover" /> : chat.name[0]}
                </div>
                {chat.online && <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-[3px] border-[#0f0f0f]"></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-sm font-black text-white truncate uppercase tracking-tight leading-none">{chat.name}</h3>
                  <span className="text-[9px] text-gray-600 font-bold uppercase ml-2 shrink-0">{chat.time}</span>
                </div>
                <p className={`text-[11px] truncate font-medium ${chat.unread > 0 ? 'text-gray-200 font-bold' : 'text-gray-500'}`}>{chat.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* MAIN CHAT AREA */}
      {selectedChat ? (
        <main className="flex-1 flex flex-col bg-[#0a0a0a] relative overflow-hidden h-full">
          
          {/* HEADER */}
          <header className="h-20 flex items-center justify-between px-4 lg:px-10 border-b border-white/5 bg-[#0a0a0a] shrink-0 z-40 sticky top-0">
            <div className="flex items-center gap-3 min-w-0">
              <button 
                onClick={() => { setSelectedChat(null); setShowMiniProfile(false); }} 
                className="p-2 -ml-1 text-gray-400 hover:text-white transition-colors md:hidden"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              
              <div 
                className="flex items-center gap-3 group cursor-pointer relative" 
                onClick={() => setShowMiniProfile(!showMiniProfile)}
              >
                <div className="relative shrink-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black border-2 border-white/10 overflow-hidden bg-white/5 transition-all group-hover:border-emerald-500/50`}>
                    {selectedChat.avatar ? <img src={selectedChat.avatar} className="w-full h-full object-cover" /> : <UserCircle className="w-full h-full text-emerald-500/50" />}
                  </div>
                  {selectedChat.online && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0a0a]"></div>}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-white leading-none uppercase tracking-tight truncate group-hover:text-emerald-500 transition-colors">{selectedChat.name}</h3>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mt-1">
                    {selectedChat.handle}
                  </p>
                </div>

                {/* COMPACT MINI PROFILE POPUP */}
                {showMiniProfile && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={(e) => { e.stopPropagation(); setShowMiniProfile(false); }}></div>
                    <div 
                      className="absolute top-14 left-0 w-64 bg-[#111] border border-white/10 rounded-2xl shadow-2xl p-5 z-50 animate-in fade-in zoom-in-95 duration-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button 
                        onClick={() => setShowMiniProfile(false)}
                        className="absolute top-3 right-3 p-1.5 bg-white/5 rounded-full text-gray-500 hover:text-white transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>

                      <div className="flex flex-col items-center text-center pt-2">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 p-0.5 shadow-xl mb-4">
                          <div className="w-full h-full rounded-[14px] bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
                              {selectedChat.avatar ? <img src={selectedChat.avatar} className="w-full h-full object-cover" /> : <UserCircle className="w-8 h-8 text-emerald-500/50" />}
                          </div>
                        </div>
                        
                        <h4 className="text-lg font-black text-white uppercase tracking-tight leading-none">{selectedChat.name}</h4>
                        <p className="text-[8px] text-emerald-500 font-black uppercase tracking-widest mt-1.5 mb-3">{selectedChat.title}</p>
                        
                        <p className="text-[10px] text-gray-400 leading-relaxed font-medium uppercase tracking-tight line-clamp-2 mb-4">
                          {selectedChat.bio || "No description provided."}
                        </p>

                        <button className="w-full bg-emerald-500 text-black py-2.5 rounded-xl font-black uppercase tracking-widest text-[9px] hover:bg-emerald-400 transition-all flex items-center justify-center gap-2">
                          <User className="w-3 h-3" /> View Profile
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1">
               <button className="p-2 text-gray-400 hover:text-white transition-all hidden sm:flex">
                  <MoreHorizontal className="w-6 h-6" />
               </button>
               <button 
                onClick={() => { setSelectedChat(null); setShowMiniProfile(false); }} 
                className="p-2 text-gray-400 hover:text-white transition-all"
               >
                  <X className="w-6 h-6" />
               </button>
            </div>
          </header>

          {/* MESSAGES AREA */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 lg:p-10 space-y-8 custom-scrollbar scroll-smooth">
            <div className="flex justify-center">
               <div className="px-4 py-1.5 bg-white/[0.03] border border-white/5 rounded-full">
                 <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Safe and Secure Chat</span>
               </div>
            </div>

            {currentMessages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.isMe ? 'flex-row-reverse' : 'flex-row'} items-start animate-in fade-in slide-in-from-bottom-2`}>
                {!msg.isMe && (
                   <div className="shrink-0 pt-1">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center overflow-hidden">
                        {selectedChat.avatar ? <img src={selectedChat.avatar} className="w-full h-full object-cover" /> : <UserCircle className="w-5 h-5 text-emerald-500" />}
                      </div>
                   </div>
                )}

                <div className={`flex flex-col max-w-[85%] sm:max-w-[70%] space-y-1 ${msg.isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`px-5 py-3.5 rounded-2xl text-[13px] leading-relaxed relative ${
                    msg.isMe 
                      ? 'bg-emerald-500 text-black font-bold rounded-tr-none shadow-xl' 
                      : 'bg-[#1a1a1a] text-gray-100 rounded-tl-none border border-white/5'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-2">
                    <span className="text-[8px] text-gray-700 font-black uppercase">{msg.timestamp.split(' ').pop()}</span>
                    {msg.isMe && <CheckCheck className={`w-3 h-3 ${msg.status === 'read' ? 'text-blue-500' : 'text-gray-800'}`} />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* INPUT AREA */}
          <div className="p-4 lg:p-8 bg-[#0a0a0a] border-t border-white/5 shrink-0 z-30">
            <div className="max-w-4xl mx-auto relative">
              
              {/* ATTACHMENT MENU POPUP */}
              {showAttachmentMenu && (
                <div className="absolute bottom-full left-4 mb-4 w-48 bg-[#161616] border border-white/10 rounded-2xl shadow-2xl p-2 animate-in slide-in-from-bottom-2 duration-200">
                   <div className="space-y-1">
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                        <FileText className="w-4 h-4 text-emerald-500" /> Document
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                        <FileCode className="w-4 h-4 text-emerald-500" /> Code Snippet
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                        <Link2 className="w-4 h-4 text-emerald-500" /> Link
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                        <Mic className="w-4 h-4 text-emerald-500" /> Audio
                      </button>
                   </div>
                </div>
              )}

              <div className="flex items-center bg-white/[0.03] border border-white/10 rounded-2xl p-1.5 pl-4 sm:pl-5 focus-within:border-emerald-500/30 transition-all group shadow-2xl">
                
                {/* Media Icons INSIDE the text box on the LEFT */}
                <div className="flex items-center gap-1 shrink-0 mr-2">
                  <button 
                    onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
                    className={`p-2 transition-colors rounded-lg ${showAttachmentMenu ? 'bg-emerald-500/10 text-emerald-500' : 'text-gray-600 hover:text-emerald-500'}`}
                    aria-label="Add attachment"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button 
                    className="p-2 text-gray-600 hover:text-emerald-500 transition-colors rounded-lg"
                    aria-label="Add image"
                  >
                    <ImageIcon className="w-5 h-5" />
                  </button>
                </div>

                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  value={newMessage} 
                  onChange={(e) => setNewMessage(e.target.value)} 
                  className="flex-1 bg-transparent border-none text-[13px] text-white focus:ring-0 placeholder:text-gray-700 py-3.5 outline-none font-medium" 
                  onKeyDown={e => e.key === 'Enter' && handleSendMessage(e)}
                />

                <div className="flex items-center gap-1">
                   <button className="hidden xs:flex p-2.5 text-gray-600 hover:text-emerald-500 transition-colors rounded-xl">
                      <Smile className="w-5.5 h-5.5" />
                   </button>
                   <button 
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()} 
                    className={`w-11 h-11 flex items-center justify-center rounded-xl transition-all shrink-0 ml-1 ${
                      newMessage.trim() 
                        ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20 scale-100 hover:bg-emerald-400' 
                        : 'text-gray-800 bg-white/5 opacity-40 cursor-not-allowed'
                    }`}
                   >
                     <Send className={`w-5 h-5 ${newMessage.trim() ? 'fill-current' : ''}`} />
                   </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        <div className="flex-1 hidden md:flex flex-col items-center justify-center text-center p-12 bg-[#0a0a0a] relative overflow-hidden">
          <div className="w-20 h-20 bg-emerald-500/5 rounded-3xl flex items-center justify-center text-gray-800 border border-white/5 mb-8 shadow-2xl group hover:border-emerald-500/20 transition-all duration-700">
            <MessageSquare className="w-8 h-8 group-hover:text-emerald-500 transition-colors" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-tighter">Direct Messages</h3>
          <p className="text-gray-600 text-[10px] font-black mt-3 max-w-xs leading-relaxed uppercase tracking-[0.2em]">Select a contact to start messaging.</p>
          <button onClick={() => setShowNewMessageModal(true)} className="mt-8 px-8 py-4 bg-emerald-500 text-black rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-400 hover:scale-105 transition-all shadow-2xl shadow-emerald-500/20">Open Directory</button>
        </div>
      )}

      {/* DIRECTORY MODAL */}
      {showNewMessageModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setShowNewMessageModal(false)}></div>
          <div className="bg-[#111] border border-white/10 rounded-[44px] w-full max-w-lg p-6 sm:p-14 relative animate-in zoom-in-95 duration-200 shadow-2xl overflow-hidden">
            <button onClick={() => setShowNewMessageModal(false)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors p-2"><X className="w-6 h-6" /></button>
            
            <div className="flex items-center gap-5 mb-10">
               <div className="p-4 bg-emerald-500/10 rounded-[20px] text-emerald-500 border border-emerald-500/20 shadow-lg"><Users className="w-6 h-6" /></div>
               <div>
                 <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none">Directory</h3>
                 <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mt-2">Find People</p>
               </div>
            </div>

            <div className="space-y-2 max-h-[300px] sm:max-h-[380px] overflow-y-auto custom-scrollbar pr-2">
              {filteredDirectory.map(item => (
                <button key={item.id} onClick={() => startNewChat(item)} className="w-full flex items-center gap-4 p-4.5 hover:bg-white/[0.04] rounded-3xl transition-all group border border-transparent hover:border-white/10">
                  <div className={`w-11 h-11 sm:w-13 sm:h-13 rounded-2xl flex items-center justify-center font-black transition-all ${item.role === UserRole.STUDENT ? 'bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black' : 'bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white'}`}>
                    {item.name[0]}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <p className="text-sm font-black text-white uppercase tracking-tight truncate group-hover:text-emerald-500 transition-colors">{item.name}</p>
                    <p className="text-[9px] text-gray-600 font-black uppercase tracking-widest mt-1">{item.title}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-800 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagesPage;
