import React, { useState } from "react";
import {
  Users,
  ShieldCheck,
  FileCheck,
  Wallet,
  Award,
  BarChart3,
  Search,
  MoreVertical,
  Ban,
  CheckCircle2,
  XCircle,
  Lock,
  ShieldAlert,
  History,
  BookOpen,
  Plus,
  Upload,
  Terminal,
  ArrowUpRight,
  TrendingUp,
  Monitor,
  FileText,
  Trash2,
  Edit3,
  Clock,
  User,
  Layout,
  Layers,
  Sparkles,
} from "lucide-react";
import StatCard from "../components/StatCard";
import { ActivityChart } from "../components/DashboardCharts";

import { ApiService } from "../services/api";
import { UserRole } from "../types";

type AdminTab =
  | "OVERVIEW"
  | "USERS"
  | "HACKATHONS"
  | "KYC"
  | "ACADEMY"
  | "AUDITS"
  | "TREASURY";

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>("OVERVIEW");
  const [searchTerm, setSearchTerm] = useState("");
  const [adminModal, setAdminModal] = useState<
    "KYC_REVIEW" | "SCORE_ENTRY" | "COURSE_UPLOAD" | "FREEZE" | null
  >(null);

  // Real Data State
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [hackathons, setHackathons] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    loadAdminData();
  }, [activeTab]);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      if (activeTab === "OVERVIEW") {
        const data = await ApiService.getAdminStats();
        setStats(data);
      } else if (activeTab === "USERS") {
        const data = await ApiService.getAdminUsers();
        setUsers(data);
      } else if (activeTab === "HACKATHONS") {
        const data = await ApiService.getAdminHackathons();
        setHackathons(data);
      }
    } catch (error) {
      console.error("Failed to load admin data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyUser = async (userId: string) => {
    await ApiService.verifyUser(userId);
    loadAdminData();
  };

  const handleBanUser = async (userId: string) => {
    await ApiService.banUser(userId);
    loadAdminData();
  };

  const handleDeleteHackathon = async (id: string) => {
    if (confirm("Are you sure you want to delete this hackathon?")) {
      await ApiService.deleteHackathon(id);
      loadAdminData();
    }
  };

  // Course Form State
  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    instructor: "",
    category: "Frontend",
    level: "Beginner",
    duration: "",
    badgeName: "",
    badgeDescription: "",
    modules: [""],
  });

  const handleAddModule = () => {
    setCourseForm({ ...courseForm, modules: [...courseForm.modules, ""] });
  };

  const handleModuleChange = (index: number, value: string) => {
    const newModules = [...courseForm.modules];
    newModules[index] = value;
    setCourseForm({ ...courseForm, modules: newModules });
  };

  const handleRemoveModule = (index: number) => {
    setCourseForm({
      ...courseForm,
      modules: courseForm.modules.filter((_, i) => i !== index),
    });
  };

  const MOCK_USERS = [
    {
      id: "u1",
      name: "Alex Johnson",
      email: "alex@j.com",
      role: "Student",
      status: "Active",
      kyc: "Verified",
      balance: "₦145,000",
    },
    {
      id: "u2",
      name: "Sarah Chen",
      email: "sarah@c.com",
      role: "Student",
      status: "Active",
      kyc: "Pending",
      balance: "₦890,000",
    },
    {
      id: "u3",
      name: "TechFlow Inc.",
      email: "hr@techflow.io",
      role: "Company",
      status: "Active",
      kyc: "Verified",
      balance: "₦4,250,000",
    },
    {
      id: "u4",
      name: "Bad Actor",
      email: "spam@bot.me",
      role: "Student",
      status: "Suspended",
      kyc: "Rejected",
      balance: "₦0",
    },
  ];

  const ModalWrapper = ({
    title,
    icon: Icon,
    children,
    color = "text-emerald-500",
    maxWidth = "max-w-lg",
  }: any) => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/95 backdrop-blur-md"
        onClick={() => setAdminModal(null)}
      ></div>
      <div
        className={`bg-[#111] border border-white/10 rounded-[40px] w-full ${maxWidth} p-8 sm:p-12 relative animate-in zoom-in-95 duration-200 shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar`}
      >
        <button
          onClick={() => setAdminModal(null)}
          className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"
        >
          <XCircle className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-4 mb-8">
          <div className={`p-3 bg-white/5 rounded-2xl ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tighter">
            {title}
          </h3>
        </div>
        {children}
      </div>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20 overflow-x-hidden">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-1">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter">
            Admin <span className="text-emerald-500">Root</span>
          </h1>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">
            Platform Governance & Global Resource Control.
          </p>
        </div>

        <div className="flex bg-[#111] p-1 rounded-2xl border border-white/5 overflow-x-auto scrollbar-hide max-w-full">
          {[
            "OVERVIEW",
            "USERS",
            "HACKATHONS",
            "KYC",
            "ACADEMY",
            "AUDITS",
            "TREASURY",
          ].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as AdminTab)}
              className={`px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeTab === tab
                  ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/10"
                  : "text-gray-600 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {activeTab === "OVERVIEW" && (
        <div className="space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              label="Total Users"
              value={stats?.total_users?.toString() || "..."}
              subValue="Across all roles"
              icon={Users}
              trend="+12%"
              color="text-blue-500"
            />
            <StatCard
              label="Active Hackathons"
              value={stats?.active_hackathons?.toString() || "..."}
              subValue="Live events"
              icon={Award}
              trend="+5%"
              color="text-purple-500"
            />
            <StatCard
              label="Pending KYC"
              value={stats?.pending_kyc?.toString() || "..."}
              subValue="Needs review"
              icon={ShieldCheck}
              trend="-2%"
              color="text-amber-500"
            />
            <StatCard
              label="Total Submissions"
              value={stats?.total_submissions?.toString() || "..."}
              subValue="All time"
              icon={FileCheck}
              trend="+18%"
              color="text-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <section className="lg:col-span-2 bg-[#111] border border-white/5 rounded-[40px] p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-white uppercase tracking-tighter">
                  Verified Activity Pulse
                </h3>
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <ActivityChart
                data={[
                  { name: "Mon", value: 400 },
                  { name: "Tue", value: 300 },
                  { name: "Wed", value: 600 },
                  { name: "Thu", value: 800 },
                  { name: "Fri", value: 500 },
                  { name: "Sat", value: 900 },
                ]}
              />
            </section>

            <section className="bg-[#111] border border-white/5 rounded-[40px] p-8 space-y-6 shadow-2xl">
              <h3 className="text-lg font-black text-white uppercase tracking-tighter flex items-center gap-3">
                <ShieldAlert className="text-amber-500 w-5 h-5" /> Critical
                Queue
              </h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="p-5 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-emerald-500/30 transition-all cursor-pointer group"
                  >
                    <p className="text-[10px] font-black text-white uppercase tracking-widest">
                      KYC Review Request #9902{i}
                    </p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-[8px] text-gray-500 font-bold uppercase">
                        Candidate ID: UID-883{i}
                      </span>
                      <button
                        onClick={() => setAdminModal("KYC_REVIEW")}
                        className="text-[8px] font-black text-emerald-500 uppercase tracking-widest group-hover:underline"
                      >
                        Audit Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-all">
                Enter Global Log
              </button>
            </section>
          </div>
        </div>
      )}

      {activeTab === "USERS" && (
        <div className="space-y-6">
          <div className="flex items-center gap-4 bg-[#111] p-2 rounded-2xl border border-white/5">
            <Search className="w-5 h-5 text-gray-500 ml-4" />
            <input
              type="text"
              placeholder="Search users by name, email or ID..."
              className="bg-transparent border-none focus:ring-0 text-white w-full h-10 text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="bg-[#111] border border-white/5 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="text-left py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      User
                    </th>
                    <th className="text-left py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Role
                    </th>
                    <th className="text-left py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Status
                    </th>
                    <th className="text-left py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      KYC
                    </th>
                    <th className="text-right py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users
                    .filter((u) =>
                      u.username
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()),
                    )
                    .map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-white/[0.02] transition-colors group"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 font-bold">
                              {user.username.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-bold text-white">
                                {user.username}
                              </div>
                              <div className="text-xs text-gray-500">
                                {user.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                              user.role === "COMPANY"
                                ? "bg-purple-500/10 text-purple-500 border-purple-500/20"
                                : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full ${user.is_active ? "bg-emerald-500" : "bg-red-500"}`}
                            ></div>
                            <span className="text-sm font-medium text-gray-300">
                              {user.is_active ? "Active" : "Banned"}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`flex items-center gap-1.5 text-xs font-bold ${user.verified ? "text-emerald-500" : "text-amber-500"}`}
                          >
                            {user.verified ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <ShieldAlert className="w-4 h-4" />
                            )}
                            {user.verified ? "Verified" : "Pending"}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {!user.verified && (
                              <button
                                onClick={() => handleVerifyUser(user.id)}
                                className="p-2 hover:bg-emerald-500/10 text-gray-400 hover:text-emerald-500 rounded-lg transition-colors"
                                title="Verify User"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => handleBanUser(user.id)}
                              className="p-2 hover:bg-red-500/10 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                              title="Ban User"
                            >
                              <Ban className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "HACKATHONS" && (
        <div className="space-y-6">
          <div className="flex items-center gap-4 bg-[#111] p-2 rounded-2xl border border-white/5">
            <Search className="w-5 h-5 text-gray-500 ml-4" />
            <input
              type="text"
              placeholder="Search hackathons..."
              className="bg-transparent border-none focus:ring-0 text-white w-full h-10 text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="bg-[#111] border border-white/5 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="text-left py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Hackathon
                    </th>
                    <th className="text-left py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Status
                    </th>
                    <th className="text-left py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Date
                    </th>
                    <th className="text-right py-4 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {hackathons
                    .filter((h) =>
                      h.title.toLowerCase().includes(searchTerm.toLowerCase()),
                    )
                    .map((hackathon) => (
                      <tr
                        key={hackathon.id}
                        className="hover:bg-white/[0.02] transition-colors group"
                      >
                        <td className="py-4 px-6">
                          <div className="font-bold text-white">
                            {hackathon.title}
                          </div>
                          <div className="text-xs text-gray-500">
                            {hackathon.tagline}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`text-xs font-bold px-2 py-1 rounded-md ${hackathon.status === "Live" ? "bg-emerald-500/10 text-emerald-500" : "bg-gray-500/10 text-gray-500"}`}
                          >
                            {hackathon.status}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="text-sm text-gray-400">
                            {new Date(
                              hackathon.start_date,
                            ).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => handleDeleteHackathon(hackathon.id)}
                            className="p-2 hover:bg-red-500/10 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                            title="Delete Hackathon"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "ACADEMY" && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-1">
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter">
                Academy Management
              </h2>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">
                Deploy new technical syllabi and control badge issuance.
              </p>
            </div>
            <button
              onClick={() => setAdminModal("COURSE_UPLOAD")}
              className="bg-emerald-500 text-black px-8 py-4 rounded-[24px] text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
            >
              <Plus className="w-4 h-4" /> Create New Module
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-[#111] border border-white/5 rounded-[40px] p-6 space-y-6 group hover:border-emerald-500/30 transition-all shadow-2xl"
              >
                <div className="aspect-video bg-[#0a0a0a] rounded-[32px] flex items-center justify-center border border-white/5 relative overflow-hidden group-hover:border-emerald-500/20 transition-all">
                  <Monitor className="w-12 h-12 text-gray-800" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="p-2.5 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl text-gray-400 hover:text-emerald-500 transition-all">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-2.5 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl text-gray-400 hover:text-red-500 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white uppercase tracking-tight leading-tight group-hover:text-emerald-500 transition-colors">
                    Course Curricula Unit {i}
                  </h3>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[8px] font-black text-gray-600 uppercase tracking-[0.2em]">
                      4 Total Lessons
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-500 text-[8px] font-black px-2 py-1 rounded-md">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "AUDITS" && (
        <div className="bg-[#111] border border-white/5 rounded-[40px] overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-xl font-black text-white uppercase tracking-tighter">
              Global Proof Audits
            </h3>
            <div className="flex gap-4">
              <div className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-gray-600" />
                <input
                  type="text"
                  placeholder="Filter by Entry ID..."
                  className="bg-transparent border-none text-[10px] text-white focus:ring-0 w-32"
                />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/[0.02] border-b border-white/5">
                <tr>
                  <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                    Submission Ref
                  </th>
                  <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                    Challenge Detail
                  </th>
                  <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                    Technical State
                  </th>
                  <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr
                    key={i}
                    className="group hover:bg-white/[0.01] transition-colors"
                  >
                    <td className="px-8 py-7">
                      <p className="text-xs font-black text-white uppercase tracking-widest">
                        Entry_Node_#10{i}
                      </p>
                      <p className="text-[9px] text-gray-600 font-bold uppercase mt-1">
                        Candidate: Alex Johnson
                      </p>
                    </td>
                    <td className="px-8 py-7">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-tight">
                        React Performance Dashboard
                      </span>
                    </td>
                    <td className="px-8 py-7">
                      <div className="flex items-center gap-2 text-amber-500">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                        <span className="text-[9px] font-black uppercase tracking-widest">
                          Awaiting Scoring
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-7 text-right">
                      <button
                        onClick={() => setAdminModal("SCORE_ENTRY")}
                        className="bg-white text-black px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-lg"
                      >
                        Grade Entry
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* KYC Review Modal */}
      {adminModal === "KYC_REVIEW" && (
        <ModalWrapper title="Identity Audit" icon={ShieldCheck}>
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest px-1">
                  Liveness Probe
                </p>
                <div className="aspect-square bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 group overflow-hidden relative">
                  <Users className="w-12 h-12 text-gray-800" />
                  <div className="absolute inset-0 bg-emerald-500/5 group-hover:opacity-100 opacity-0 transition-opacity flex items-center justify-center">
                    <span className="text-[8px] font-black uppercase text-emerald-500">
                      Scan match 98%
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest px-1">
                  Identity Document
                </p>
                <div className="aspect-square bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 group overflow-hidden relative">
                  <FileText className="w-12 h-12 text-gray-800" />
                  <div className="absolute inset-0 bg-emerald-500/5 group-hover:opacity-100 opacity-0 transition-opacity flex items-center justify-center">
                    <span className="text-[8px] font-black uppercase text-emerald-500">
                      Verified BVN/NIN
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white/5 rounded-[32px] space-y-4 border border-white/5">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-gray-500 font-bold uppercase tracking-widest">
                  Verified Legal Name
                </span>
                <span className="text-white font-black uppercase tracking-tight">
                  Alex J. Johnson
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-gray-500 font-bold uppercase tracking-widest">
                  Document Index
                </span>
                <span className="text-white font-black tracking-widest">
                  NG-PASS-1029384
                </span>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setAdminModal(null)}
                className="flex-1 py-5 bg-red-500/10 text-red-500 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-red-500 hover:text-white transition-all border border-red-500/20"
              >
                Reject Claim
              </button>
              <button
                onClick={() => setAdminModal(null)}
                className="flex-1 py-5 bg-emerald-500 text-black rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
              >
                Approve Identity
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}

      {/* Course Upload Modal - COMPREHENSIVE OVERHAUL */}
      {adminModal === "COURSE_UPLOAD" && (
        <ModalWrapper
          title="Academy Deployment"
          icon={BookOpen}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left Column: Basic Info */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Layout className="w-3 h-3" /> Module Title
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none font-bold"
                    placeholder="e.g. Distributed Ledger Technology Masterclass"
                    value={courseForm.title}
                    onChange={(e) =>
                      setCourseForm({ ...courseForm, title: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <User className="w-3 h-3" /> Instructor Identity
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none font-bold"
                    placeholder="e.g. Dr. Sarah Connor"
                    value={courseForm.instructor}
                    onChange={(e) =>
                      setCourseForm({
                        ...courseForm,
                        instructor: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 flex items-center gap-2">
                      <Layers className="w-3 h-3" /> Category
                    </label>
                    <select
                      className="w-full bg-[#161616] border border-white/10 rounded-2xl py-4 px-5 text-xs text-white font-bold outline-none appearance-none cursor-pointer"
                      value={courseForm.category}
                      onChange={(e) =>
                        setCourseForm({
                          ...courseForm,
                          category: e.target.value,
                        })
                      }
                    >
                      <option>Frontend</option>
                      <option>Backend</option>
                      <option>Web3</option>
                      <option>Systems</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 flex items-center gap-2">
                      <Monitor className="w-3 h-3" /> Proficiency Level
                    </label>
                    <select
                      className="w-full bg-[#161616] border border-white/10 rounded-2xl py-4 px-5 text-xs text-white font-bold outline-none appearance-none cursor-pointer"
                      value={courseForm.level}
                      onChange={(e) =>
                        setCourseForm({ ...courseForm, level: e.target.value })
                      }
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Clock className="w-3 h-3" /> Duration
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:border-emerald-500/50 outline-none font-bold"
                    placeholder="e.g. 15h 10m"
                    value={courseForm.duration}
                    onChange={(e) =>
                      setCourseForm({ ...courseForm, duration: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <FileText className="w-3 h-3" /> Briefing Summary
                  </label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white h-32 focus:border-emerald-500/50 outline-none resize-none leading-relaxed font-medium"
                    placeholder="High-level overview of the course content..."
                    value={courseForm.description}
                    onChange={(e) =>
                      setCourseForm({
                        ...courseForm,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              {/* Right Column: Assets, Syllabus & Badge */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">
                    Visual Thumbnail
                  </label>
                  <div className="border-2 border-dashed border-white/5 rounded-[32px] p-10 text-center hover:bg-white/[0.01] transition-all cursor-pointer group hover:border-emerald-500/30">
                    <Upload className="w-10 h-10 text-gray-800 mx-auto mb-3 group-hover:text-emerald-500 transition-colors" />
                    <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest">
                      Upload Cover Image
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-2">
                      <Terminal className="w-3 h-3" /> Technical Syllabus
                    </label>
                    <button
                      onClick={handleAddModule}
                      className="text-[9px] font-black text-emerald-500 hover:text-white uppercase tracking-widest flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Lesson
                    </button>
                  </div>
                  <div className="space-y-3">
                    {courseForm.modules.map((m, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          type="text"
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white font-bold outline-none focus:border-emerald-500/50"
                          placeholder={`Lesson ${i + 1} title`}
                          value={m}
                          onChange={(e) =>
                            handleModuleChange(i, e.target.value)
                          }
                        />
                        {courseForm.modules.length > 1 && (
                          <button
                            onClick={() => handleRemoveModule(i)}
                            className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-emerald-500/[0.03] border border-emerald-500/10 p-6 rounded-[32px] space-y-6">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-emerald-500" />
                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest">
                      Badge Generation
                    </h4>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-gray-600 uppercase tracking-tight ml-1">
                        Verified Badge Name
                      </label>
                      <input
                        type="text"
                        className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-emerald-500/50 font-bold"
                        placeholder="e.g. Cloud Native Architect"
                        value={courseForm.badgeName}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            badgeName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-gray-600 uppercase tracking-tight ml-1">
                        Badge Description
                      </label>
                      <input
                        type="text"
                        className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-emerald-500/50 font-bold"
                        placeholder="Briefly state what this badge proves..."
                        value={courseForm.badgeDescription}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            badgeDescription: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-[32px] flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-emerald-200/50 leading-relaxed font-bold uppercase tracking-tight">
                Confirming deployment will commit this curricula to the public
                academy ledger. All associated badge IDs will be minted upon
                student completion.
              </p>
            </div>

            <button
              onClick={() => setAdminModal(null)}
              className="w-full py-6 bg-emerald-500 text-black font-black uppercase text-xs tracking-[0.2em] rounded-[24px] shadow-2xl hover:bg-emerald-400 transition-all active:scale-[0.98]"
            >
              Launch Technical Curricula
            </button>
          </div>
        </ModalWrapper>
      )}

      {/* Scoring Modal */}
      {adminModal === "SCORE_ENTRY" && (
        <ModalWrapper
          title="Performance Scorer"
          icon={Award}
          color="text-amber-500"
        >
          <div className="space-y-8">
            <div className="p-6 bg-white/5 rounded-3xl space-y-4 border border-white/5">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-gray-600 font-black uppercase tracking-widest">
                  Submission ID
                </span>
                <span className="text-white font-black tracking-widest">
                  TXN_90124
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-gray-600 font-black uppercase tracking-widest">
                  Entry URI
                </span>
                <span className="text-emerald-500 font-black flex items-center gap-1.5 cursor-pointer hover:underline">
                  Verify Source <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-end mb-2">
                <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">
                  Verified Score:{" "}
                  <span className="text-emerald-500 text-2xl ml-2">92%</span>
                </p>
                <span className="text-[8px] text-gray-700 font-black uppercase">
                  Top 4% Global
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue={92}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">
                Auditor Feedback Log
              </label>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white h-32 focus:border-emerald-500/50 outline-none resize-none leading-relaxed font-medium"
                placeholder="Document architectural critique for the candidate..."
              />
            </div>
            <button
              onClick={() => setAdminModal(null)}
              className="w-full py-5 bg-emerald-500 text-black font-black uppercase text-[10px] tracking-[0.2em] rounded-2xl shadow-xl hover:bg-emerald-400 transition-all"
            >
              Dispatch Final Grade
            </button>
          </div>
        </ModalWrapper>
      )}

      {/* Wallet Oversight Modal */}
      {adminModal === "FREEZE" && (
        <ModalWrapper title="Capital Control" icon={Lock} color="text-red-500">
          <div className="space-y-8">
            <div className="text-center p-12 border border-dashed border-red-500/30 rounded-[40px] bg-red-500/[0.02]">
              <Lock className="w-12 h-12 text-red-500 mx-auto mb-6" />
              <h4 className="text-xl font-black text-white uppercase tracking-tighter">
                Freeze Identity Wallet?
              </h4>
              <p className="text-xs text-gray-600 mt-4 leading-relaxed font-bold uppercase tracking-tight">
                This will suspend all inward milestones and outward clearance
                transactions immediately. Mandatory for suspected fraudulent
                audits.
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setAdminModal(null)}
                className="flex-1 py-5 bg-white/5 text-gray-600 rounded-2xl font-black uppercase tracking-widest text-[10px] border border-white/5"
              >
                Abort
              </button>
              <button
                onClick={() => setAdminModal(null)}
                className="flex-1 py-5 bg-red-500 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-red-500/20 hover:bg-red-600 transition-all"
              >
                Lock Node
              </button>
            </div>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
};

export default AdminDashboard;
