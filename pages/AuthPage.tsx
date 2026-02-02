import React, { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Code2,
  User,
  Building2,
  ArrowLeft,
  Github,
  ChevronRight,
  Sparkles,
  Rocket,
  CheckCircle2,
  Globe,
  Linkedin,
  ShieldCheck,
  Zap,
  Terminal,
  UserPlus,
  Briefcase,
  ArrowRight,
  ShieldAlert,
  Loader2,
  Chrome,
  Apple,
} from "lucide-react";
import { UserRole } from "../types";

interface AuthPageProps {
  initialIsLogin?: boolean;
  onBack: () => void;
  onLogin: (credentials: any) => void;
  onViewLegal: (type: "TERMS" | "PRIVACY") => void;
  onForgotPassword: () => void;
}

type OnboardingStep = "BASICS" | "SKILLS" | "PORTFOLIO" | "READY";

const AuthPage: React.FC<AuthPageProps> = ({
  initialIsLogin = true,
  onBack,
  onLogin,
  onViewLegal,
  onForgotPassword,
}) => {
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  // Onboarding State
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] =
    useState<OnboardingStep>("BASICS");
  const [isFinalizing, setIsFinalizing] = useState(false);

  const [onboardingData, setOnboardingData] = useState({
    username: "",
    title: "",
    skills: [] as string[],
    github: "",
    linkedin: "",
  });

  const SKILL_OPTIONS = [
    "React",
    "TypeScript",
    "Rust",
    "Cairo",
    "Python",
    "Go",
    "Node.js",
    "Solidity",
    "UI/UX",
  ];

  const toggleSkill = (skill: string) => {
    setOnboardingData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      onLogin({ username: loginData.username, password: loginData.password });
    } else {
      setShowOnboarding(true);
    }
  };

  const finalizeOnboarding = () => {
    setIsFinalizing(true);
    setTimeout(() => {
      onLogin({ ...onboardingData, role, password: loginData.password });
    }, 2000);
  };

  const handleSocialLogin = (provider: string) => {
    alert(
      `Initiating ${provider} login... (Requires Client IDs configuration)`,
    );
  };

  // Apple & Google Icons
  const AppleIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.05 20.28c-.98.95-2.05 1.72-3.21 1.72-1.12 0-1.48-.68-2.77-.68-1.3 0-1.7.66-2.76.68-1.11.02-2.12-.72-3.15-1.72C3.1 18.25 1.5 14.82 1.5 11.69c0-5.11 3.32-7.81 6.47-7.81 1.66 0 2.98.98 3.82.98.81 0 2.29-1.14 4.2-1.14 1.58 0 4.1.58 5.6 2.76-3.41 2.01-2.86 6.34.61 7.74-1.33 3.42-3.8 6.06-5.15 6.06zM12.03 3.91c-.01-2.18 1.81-4.04 3.95-4.06.2 2.45-2.12 4.26-3.95 4.06z" />
    </svg>
  );

  const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );

  if (showOnboarding) {
    const steps = [
      { id: "BASICS", label: "Identity" },
      { id: "SKILLS", label: "Stack" },
      { id: "PORTFOLIO", label: "Proofs" },
      { id: "READY", label: "Launch" },
    ];
    const currentIdx = steps.findIndex((s) => s.id === onboardingStep);

    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-500">
        <div className="w-full max-w-xl bg-[#111] border border-white/5 rounded-[48px] p-8 sm:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Rocket className="w-64 h-64 text-emerald-500 rotate-12" />
          </div>

          <header className="mb-12 relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Terminal className="text-black w-5 h-5" />
              </div>
              <span className="text-sm font-black text-emerald-500 uppercase tracking-widest">
                Initialization Protocol
              </span>
            </div>

            <div className="flex items-center gap-2 mb-8">
              {steps.map((s, i) => (
                <div
                  key={s.id}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-700 ${i <= currentIdx ? "bg-emerald-500" : "bg-white/5"}`}
                />
              ))}
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter leading-none">
              {onboardingStep === "BASICS" && (
                <>
                  Initialize <span className="text-emerald-500">Profile</span>
                </>
              )}
              {onboardingStep === "SKILLS" && (
                <>
                  Define <span className="text-emerald-500">Expertise</span>
                </>
              )}
              {onboardingStep === "PORTFOLIO" && (
                <>
                  Connect <span className="text-emerald-500">Proofs</span>
                </>
              )}
              {onboardingStep === "READY" && (
                <>
                  Protocol <span className="text-emerald-500">Ready</span>
                </>
              )}
            </h2>
          </header>

          <div className="relative z-10 min-h-[320px]">
            {onboardingStep === "BASICS" && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">
                    Username / Identifier
                  </label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                    <input
                      type="text"
                      value={onboardingData.username}
                      onChange={(e) =>
                        setOnboardingData({
                          ...onboardingData,
                          username: e.target.value,
                        })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white text-sm font-bold outline-none focus:border-emerald-500/50"
                      placeholder="e.g. alex_codes"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">
                    Current Focus / Title
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                    <input
                      type="text"
                      value={onboardingData.title}
                      onChange={(e) =>
                        setOnboardingData({
                          ...onboardingData,
                          title: e.target.value,
                        })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white text-sm font-bold outline-none focus:border-emerald-500/50"
                      placeholder="e.g. Full Stack Engineer"
                    />
                  </div>
                </div>
              </div>
            )}

            {onboardingStep === "SKILLS" && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <p className="text-sm text-gray-500 font-medium uppercase tracking-tight">
                  Select your core tech stack for personalized challenge
                  routing.
                </p>
                <div className="flex flex-wrap gap-3">
                  {SKILL_OPTIONS.map((skill) => {
                    const isSelected = onboardingData.skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`px-5 py-3 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                          isSelected
                            ? "bg-emerald-500 border-emerald-400 text-black shadow-lg shadow-emerald-500/10"
                            : "bg-white/5 border-white/5 text-gray-500 hover:border-white/20"
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {onboardingStep === "PORTFOLIO" && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">
                    GitHub Handler
                  </label>
                  <div className="relative">
                    <Github className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                    <input
                      type="text"
                      value={onboardingData.github}
                      onChange={(e) =>
                        setOnboardingData({
                          ...onboardingData,
                          github: e.target.value,
                        })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white text-sm font-bold outline-none focus:border-emerald-500/50"
                      placeholder="github.com/..."
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1">
                    LinkedIn Profile
                  </label>
                  <div className="relative">
                    <Linkedin className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                    <input
                      type="text"
                      value={onboardingData.linkedin}
                      onChange={(e) =>
                        setOnboardingData({
                          ...onboardingData,
                          linkedin: e.target.value,
                        })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm font-bold outline-none focus:border-emerald-500/50"
                      placeholder="linkedin.com/in/..."
                    />
                  </div>
                </div>
              </div>
            )}

            {onboardingStep === "READY" && (
              <div className="text-center space-y-8 animate-in zoom-in-95 duration-500 flex flex-col items-center">
                <div className="w-24 h-24 bg-emerald-500/10 rounded-[32px] flex items-center justify-center border border-emerald-500/20 shadow-2xl">
                  {isFinalizing ? (
                    <Zap className="w-12 h-12 text-emerald-500 animate-pulse" />
                  ) : (
                    <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter">
                    Systems Operational
                  </h3>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed font-medium uppercase tracking-tight">
                    Your professional node has been established. Redirecting to
                    your master console.
                  </p>
                </div>
              </div>
            )}
          </div>

          <footer className="mt-12 flex items-center justify-between relative z-10">
            {onboardingStep !== "READY" && (
              <button
                onClick={prevStep}
                disabled={onboardingStep === "BASICS"}
                className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                  onboardingStep === "BASICS"
                    ? "opacity-0 pointer-events-none"
                    : "text-gray-600 hover:text-white"
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>
            )}

            {onboardingStep !== "READY" ? (
              <button
                onClick={nextStep}
                disabled={
                  onboardingStep === "BASICS" && !onboardingData.username
                }
                className="bg-white text-black px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 transition-all flex items-center gap-3 shadow-xl"
              >
                {onboardingStep === "PORTFOLIO" ? "Finalize" : "Continue"}{" "}
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={finalizeOnboarding}
                disabled={isFinalizing}
                className="w-full bg-emerald-500 text-black py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-500/20 flex items-center justify-center gap-3"
              >
                {isFinalizing ? (
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                ) : (
                  <>
                    Enter Dashboard <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </footer>
        </div>
      </div>
    );
  }

  function nextStep() {
    if (onboardingStep === "BASICS") setOnboardingStep("SKILLS");
    else if (onboardingStep === "SKILLS") setOnboardingStep("PORTFOLIO");
    else if (onboardingStep === "PORTFOLIO") setOnboardingStep("READY");
  }

  function prevStep() {
    if (onboardingStep === "SKILLS") setOnboardingStep("BASICS");
    else if (onboardingStep === "PORTFOLIO") setOnboardingStep("SKILLS");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4 sm:px-6 py-10">
      <div className="w-full max-w-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-6 text-xs sm:text-sm font-bold uppercase tracking-widest group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />{" "}
          Back
        </button>

        <div className="bg-[#111] border border-white/5 p-6 sm:p-10 rounded-[40px] shadow-2xl">
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shrink-0">
                <Code2 className="text-black w-5 h-5" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter">
                NextHire<span className="text-emerald-500">Labs</span>
              </span>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-center mb-1 text-white uppercase tracking-tight">
            {isLogin ? "Secure Login" : "Elite Registration"}
          </h2>
          <p className="text-gray-500 text-center text-[10px] sm:text-xs mb-8 font-bold uppercase tracking-widest">
            {isLogin
              ? "Access your verified dashboard"
              : "Start your proof-based career"}
          </p>

          <div className="flex gap-4 mb-8 justify-center">
            <button
              onClick={() => handleSocialLogin("google")}
              className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
            >
              <Chrome className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </button>
            <button
              onClick={() => handleSocialLogin("github")}
              className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
            >
              <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </button>
            <button
              onClick={() => handleSocialLogin("apple")}
              className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
            >
              <Apple className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </button>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-white/10 flex-1"></div>
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
              Or continue with email
            </span>
            <div className="h-px bg-white/10 flex-1"></div>
          </div>

          <div className="flex bg-white/5 p-1 rounded-2xl mb-8">
            <button
              onClick={() => setRole(UserRole.STUDENT)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all ${role === UserRole.STUDENT ? "bg-emerald-500 text-black shadow-lg" : "text-gray-400 hover:text-gray-200"}`}
            >
              <User className="w-4 h-4 shrink-0" /> Student
            </button>
            <button
              onClick={() => setRole(UserRole.COMPANY)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all ${role === UserRole.COMPANY ? "bg-emerald-500 text-black shadow-lg" : "text-gray-400 hover:text-gray-200"}`}
            >
              <Building2 className="w-4 h-4 shrink-0" /> Company
            </button>
          </div>

          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-[9px] font-black text-gray-600 uppercase mb-2 tracking-widest ml-1">
                Username
              </label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                <input
                  type="text"
                  placeholder="username"
                  value={loginData.username}
                  onChange={(e) =>
                    setLoginData({ ...loginData, username: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-gray-800 font-bold"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[9px] font-black text-gray-600 uppercase mb-2 tracking-widest ml-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-gray-800 font-bold"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="animate-in slide-in-from-top-2">
                <label className="block text-[9px] font-black text-gray-600 uppercase mb-2 tracking-widest ml-1">
                  Confirm Identity Key
                </label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-700" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-gray-800 font-bold"
                    required
                  />
                </div>
              </div>
            )}

            {!isLogin && (
              <div className="flex items-start gap-3 py-2 animate-in fade-in">
                <div className="relative flex items-center h-5">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="w-4 h-4 bg-white/5 border-white/10 rounded border text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer"
                  />
                </div>
                <label
                  htmlFor="terms"
                  className="text-[10px] text-gray-600 font-bold uppercase tracking-tight leading-relaxed"
                >
                  I agree to the{" "}
                  <button
                    onClick={() => onViewLegal("TERMS")}
                    type="button"
                    className="text-emerald-500 hover:underline"
                  >
                    Terms of Service
                  </button>{" "}
                  and{" "}
                  <button
                    onClick={() => onViewLegal("PRIVACY")}
                    type="button"
                    className="text-emerald-500 hover:underline"
                  >
                    Privacy Policy
                  </button>
                  .
                </label>
              </div>
            )}

            {isLogin && (
              <div className="flex justify-end">
                <button
                  onClick={onForgotPassword}
                  type="button"
                  className="text-[9px] text-emerald-500 hover:text-emerald-400 font-black uppercase tracking-widest"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={!isLogin && !termsAccepted}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl mt-4 text-xs sm:text-sm ${
                isLogin || termsAccepted
                  ? "bg-emerald-500 text-black hover:bg-emerald-400 shadow-emerald-500/10"
                  : "bg-white/5 text-gray-700 cursor-not-allowed shadow-none"
              }`}
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-px bg-white/5 flex-1"></div>
              <span className="text-[8px] font-black text-gray-700 uppercase tracking-[0.3em]">
                Quick Connect
              </span>
              <div className="h-px bg-white/5 flex-1"></div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                className="flex-1 bg-white/5 border border-white/10 text-white p-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all group"
              >
                <GoogleIcon />
                <span className="text-[9px] font-black uppercase tracking-widest group-hover:text-emerald-500">
                  Google
                </span>
              </button>
              <button
                type="button"
                className="flex-1 bg-white/5 border border-white/10 text-white p-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all group"
              >
                <AppleIcon />
                <span className="text-[9px] font-black uppercase tracking-widest group-hover:text-emerald-500">
                  Apple
                </span>
              </button>
              <button
                type="button"
                className="flex-1 bg-white/5 border border-white/10 text-white p-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all group"
              >
                <Github className="w-4 h-4" />
                <span className="text-[9px] font-black uppercase tracking-widest group-hover:text-emerald-500">
                  GitHub
                </span>
              </button>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-gray-500 text-[11px] font-bold uppercase tracking-widest">
              {isLogin ? "New to the platform?" : "Already verified?"}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-emerald-500 font-black ml-2 hover:underline decoration-emerald-500/30 transition-all uppercase tracking-widest text-[10px]"
              >
                {isLogin ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
