import React, { useState, useEffect, useMemo } from "react";
import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import StudentDashboard from "./pages/StudentDashboard";
import CompanyDashboard from "./pages/CompanyDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ChallengesPage from "./pages/ChallengesPage";
import ChallengeDetailPage from "./pages/ChallengeDetailPage";
import HackathonsPage from "./pages/HackathonsPage";
import HackathonDetailPage from "./pages/HackathonDetailPage";
import ProfilePage from "./pages/ProfilePage";
import EditProfilePage from "./pages/EditProfilePage";
import WalletPage from "./pages/WalletPage";
import CompanyWalletPage from "./pages/CompanyWalletPage";
import AcademyPage from "./pages/AcademyPage";
import MessagesPage from "./pages/MessagesPage";
import SubmissionsPage from "./pages/SubmissionsPage";
import KYCPage from "./pages/KYCPage";
import SettingsPage from "./pages/SettingsPage";
import TalentPoolPage from "./pages/TalentPoolPage";
import InterviewsPage from "./pages/InterviewsPage";
import CompanyProfilePage from "./pages/CompanyProfilePage";
import CompanyPublicProfile from "./pages/CompanyPublicProfile";
import PaymentHistoryPage from "./pages/PaymentHistoryPage";
import PostChallengePage from "./pages/PostChallengePage";
import BadgesPage from "./pages/BadgesPage";
import NotificationsPage from "./pages/NotificationsPage";
import PublicTalentCard from "./pages/PublicTalentCard";
import LegalPage from "./pages/LegalPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import Toast, { ToastType } from "./components/Toast";
import { UserRole, Challenge, Hackathon, Submission, Badge } from "./types";
import {
  MOCK_CHALLENGES,
  MOCK_HACKATHONS,
  MOCK_SUBMISSIONS,
  MOCK_BADGES,
} from "./constants";
import { ApiService } from "./services/api";

const App: React.FC = () => {
  // Authentication & Verification State
  const [userRole, setUserRole] = useState<UserRole>(UserRole.GUEST);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // Data State (Centralized Source of Truth)
  const [challenges, setChallenges] = useState<Challenge[]>(MOCK_CHALLENGES);
  const [hackathons, setHackathons] = useState<Hackathon[]>(MOCK_HACKATHONS);
  const [submissions, setSubmissions] =
    useState<Submission[]>(MOCK_SUBMISSIONS);
  const [userBadges, setUserBadges] = useState<Badge[]>(MOCK_BADGES);
  const [walletBalance, setWalletBalance] = useState(145000);
  const [activeProjectIds, setActiveProjectIds] = useState<string[]>([]);

  // UI State
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(
    null,
  );
  const [selectedHackathonId, setSelectedHackathonId] = useState<string | null>(
    null,
  );
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null,
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null,
  );
  const [selectedAcademyCourseId, setSelectedAcademyCourseId] = useState<
    string | null
  >(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);
  const [legalView, setLegalView] = useState<"TERMS" | "PRIVACY" | null>(null);
  const [isForgotPasswordView, setIsForgotPasswordView] = useState(false);
  const [prefilledMessage, setPrefilledMessage] = useState<string | null>(null);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("auth_token");
      if (token) {
        try {
          const user = await ApiService.getCurrentUser();
          setUserRole(user.role as UserRole);
          setIsAuthenticated(true);

          // Load initial data
          loadData();
        } catch (error) {
          console.error("Session expired or invalid", error);
          localStorage.removeItem("auth_token");
          localStorage.removeItem("user_id");
          localStorage.removeItem("user_role");
        }
      }
    };
    initAuth();
  }, []);

  const loadData = async () => {
    try {
      const [fetchedChallenges, fetchedHackathons, balanceData] =
        await Promise.all([
          ApiService.getChallenges(),
          ApiService.getHackathons(),
          ApiService.getBalance(),
        ]);
      setChallenges(fetchedChallenges);
      setHackathons(fetchedHackathons);
      setWalletBalance(balanceData.available);

      // Submissions and Badges might need endpoints
      // const fetchedSubmissions = await ApiService.getSubmissions();
      // setSubmissions(fetchedSubmissions);
    } catch (error) {
      console.error("Failed to load data", error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  // Derived State (Dynamic text based on actual data)
  const userStats = useMemo(() => {
    const completed = submissions.filter((s) => s.status === "Graded").length;
    const avgMastery =
      submissions.length > 0
        ? Math.round(
            submissions.reduce((acc, s) => acc + (s.score || 0), 0) /
              submissions.length,
          )
        : 0;
    return { completed, avgMastery, rank: "#42 Global" };
  }, [submissions]);

  const showToast = (message: string, type: ToastType = "success") => {
    setToast({ message, type });
  };

  const handleLogin = async (credentials: any) => {
    try {
      // If credentials has role, it might be the old mock flow or registration
      // But for now we assume credentials has username/password for login
      // If it's just a role (from old code), we might break.
      // AuthPage now passes { username, password }

      if (credentials.username && credentials.password) {
        const user = await ApiService.login(
          credentials.username,
          credentials.password,
        );
        setUserRole(user.role as UserRole);
        setIsAuthenticated(true);
        setActiveTab("dashboard");
        showToast(`Welcome back, ${user.username}`, "success");
      } else {
        // Fallback for parts of the app still passing just role?
        // or if it's the registration flow which passes extra data
        // For now, let's assume it works if we have username/password
        // If it's registration, we might need to register first.
        // Let's handle registration in AuthPage or here.
        // AuthPage calls onLogin for both login and registration (finalizeOnboarding).

        if (credentials.role && credentials.password) {
          // Registration flow from finalizeOnboarding
          await ApiService.register({
            username: credentials.username,
            password: credentials.password,
            email: credentials.username, // Using username as email for simplicity or assume separate
            role: credentials.role,
            // other fields
          });
          // Then login
          const user = await ApiService.login(
            credentials.username,
            credentials.password,
          );
          setUserRole(user.role as UserRole);
          setIsAuthenticated(true);
          setActiveTab("dashboard");
          showToast(`Welcome, ${user.username}`, "success");
        }
      }
    } catch (error) {
      console.error(error);
      showToast("Authentication failed", "error");
    }
  };

  const handleLogout = async () => {
    await ApiService.logout();
    setIsAuthenticated(false);
    setUserRole(UserRole.GUEST);
    setActiveTab("dashboard");
    showToast("Signed out successfully", "info");
  };

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedChallengeId(null);
    setSelectedHackathonId(null);
    setSelectedCompanyId(null);
    setSelectedStudentId(null);
    setSelectedAcademyCourseId(null);
    setIsEditingProfile(false);
    setPrefilledMessage(null);
  };

  // Data Mutation Handlers
  const handleStartChallenge = (id: string) => {
    setActiveProjectIds((prev) => [...prev, id]);
    showToast("Challenge timer initiated. Node is logging activity.", "info");
  };

  const handleSubmitChallenge = (challengeId: string) => {
    const challenge = challenges.find((c) => c.id === challengeId);
    const newSubmission: Submission = {
      id: `sub-${Date.now()}`,
      challengeId,
      studentId: "st-1",
      studentName: "Alex Johnson",
      challengeTitle: challenge?.title || "Unknown Project",
      status: "Pending",
      submittedAt: new Date().toISOString().split("T")[0],
      type: "Challenge",
    };

    setSubmissions((prev) => [newSubmission, ...prev]);
    setSelectedChallengeId(null);
    showToast("Audit package dispatched for review.", "success");
  };

  const handleEnrollAcademy = (courseId: string, badge: any) => {
    // Logic for enrolling and completing academy courses could go here
    showToast(`Enrolled in course. Required for ${badge.name}.`, "info");
  };

  const handleAddFunds = (amount: number) => {
    setWalletBalance((prev) => prev + amount);
    showToast(`Ledger updated: +₦${amount.toLocaleString()}`, "success");
  };

  if (isForgotPasswordView) {
    return <ForgotPasswordPage onBack={() => setIsForgotPasswordView(false)} />;
  }

  if (legalView) {
    return <LegalPage type={legalView} onBack={() => setLegalView(null)} />;
  }

  if (!isAuthenticated) {
    if (userRole === UserRole.GUEST) {
      return (
        <LandingPage
          onGetStarted={() => setUserRole(UserRole.STUDENT)}
          onLogin={() => setUserRole(UserRole.STUDENT)}
        />
      );
    }
    return (
      <AuthPage
        onBack={() => setUserRole(UserRole.GUEST)}
        onLogin={handleLogin}
        onViewLegal={(type) => setLegalView(type)}
        onForgotPassword={() => setIsForgotPasswordView(true)}
      />
    );
  }

  const renderContent = () => {
    if (selectedChallengeId) {
      const challenge = challenges.find((c) => c.id === selectedChallengeId);
      if (challenge) {
        return (
          <ChallengeDetailPage
            challenge={challenge}
            onBack={() => setSelectedChallengeId(null)}
            onViewCompany={() => {
              setSelectedCompanyId("techflow-inc");
              setSelectedChallengeId(null);
            }}
            onStartProject={handleStartChallenge}
            onSubmit={() => handleSubmitChallenge(selectedChallengeId)}
            startImmediately={activeProjectIds.includes(selectedChallengeId)}
            isAlreadySubmitted={submissions.some(
              (s) => s.challengeId === selectedChallengeId,
            )}
          />
        );
      }
    }

    if (selectedHackathonId) {
      const hack = hackathons.find((h) => h.id === selectedHackathonId);
      if (hack) {
        return (
          <HackathonDetailPage
            hackathon={hack}
            onBack={() => setSelectedHackathonId(null)}
          />
        );
      }
    }

    if (selectedCompanyId) {
      return (
        <CompanyPublicProfile
          companyId={selectedCompanyId}
          onBack={() => setSelectedCompanyId(null)}
          onSelectChallenge={(id) => {
            setSelectedChallengeId(id);
            setSelectedCompanyId(null);
          }}
        />
      );
    }

    if (selectedStudentId) {
      return (
        <PublicTalentCard
          id={selectedStudentId}
          onBack={() => setSelectedStudentId(null)}
          onHire={() => {
            setSelectedStudentId(null);
            showToast("Hiring offer dispatched successfully", "success");
          }}
          onMessage={(text) => {
            setPrefilledMessage(text || null);
            setSelectedStudentId(null);
            setActiveTab("messages");
          }}
        />
      );
    }

    if (isEditingProfile) {
      return <EditProfilePage onBack={() => setIsEditingProfile(false)} />;
    }

    switch (activeTab) {
      case "dashboard":
        if (userRole === UserRole.ADMIN) return <AdminDashboard />;
        if (userRole === UserRole.STUDENT) {
          return (
            <StudentDashboard
              isVerified={isVerified}
              stats={userStats}
              walletBalance={walletBalance}
              onBrowse={() => setActiveTab("challenges")}
              onVerify={() => setActiveTab("kyc")}
              onWithdraw={() => setActiveTab("wallet")}
              onSelectChallenge={(id) => setSelectedChallengeId(id)}
              onSelectHackathon={(id) => setSelectedHackathonId(id)}
              onViewBadges={() => setActiveTab("badges")}
              onViewAcademy={() => setActiveTab("academy")}
              onMessage={() => setActiveTab("messages")}
            />
          );
        }
        return (
          <CompanyDashboard
            onCreateChallenge={() => setActiveTab("post-challenge")}
            onViewTalent={() => setActiveTab("talent-pool")}
            onViewHackathons={() => setActiveTab("hackathons")}
            onViewChallenges={() => setActiveTab("challenges")}
          />
        );

      case "challenges":
        return (
          <ChallengesPage
            activeProjectIds={activeProjectIds}
            submissions={submissions}
            onSelectChallenge={(id) => setSelectedChallengeId(id)}
            onCreateChallenge={() => setActiveTab("post-challenge")}
            role={userRole}
            onMessage={() => setActiveTab("messages")}
          />
        );

      case "post-challenge":
        return <PostChallengePage onBack={() => setActiveTab("challenges")} />;

      case "hackathons":
        return (
          <HackathonsPage
            role={userRole}
            onBack={() => setActiveTab("dashboard")}
            onSelectHackathon={(id) => setSelectedHackathonId(id)}
          />
        );

      case "academy":
        return (
          <AcademyPage
            role={userRole}
            initialCourseId={selectedAcademyCourseId}
            onClearCourseId={() => setSelectedAcademyCourseId(null)}
          />
        );

      case "messages":
        return (
          <MessagesPage
            userRole={userRole}
            initialMessageText={prefilledMessage}
          />
        );

      case "badges":
        return (
          <BadgesPage
            earnedBadges={userBadges}
            onGoToAcademyCourse={(courseId) => {
              setSelectedAcademyCourseId(courseId);
              setActiveTab("academy");
            }}
          />
        );

      case "wallet":
        if (userRole === UserRole.COMPANY)
          return (
            <CompanyWalletPage
              onViewHistory={() => setActiveTab("payment-history")}
            />
          );
        return (
          <WalletPage
            balance={walletBalance}
            onAddFunds={handleAddFunds}
            onViewHistory={() => setActiveTab("payment-history")}
          />
        );

      case "profile":
        if (userRole === UserRole.COMPANY) return <CompanyProfilePage />;
        return (
          <ProfilePage
            isVerified={isVerified}
            stats={userStats}
            badges={userBadges}
            onEdit={() => setIsEditingProfile(true)}
          />
        );

      case "talent-pool":
        return (
          <TalentPoolPage
            onMessage={() => setActiveTab("messages")}
            onViewStudentProfile={(id) => setSelectedStudentId(id)}
          />
        );

      case "kyc":
        return (
          <KYCPage
            onBack={() => setActiveTab("dashboard")}
            onVerifySuccess={() => {
              setIsVerified(true);
              showToast(
                "Professional audit complete. Identity verified.",
                "success",
              );
            }}
          />
        );

      case "settings":
        return <SettingsPage onDeleteAccount={handleLogout} />;

      case "notifications":
        return (
          <NotificationsPage
            onViewTransaction={() => setActiveTab("payment-history")}
            onParticipateChallenge={(id) =>
              setSelectedChallengeId(id || "ch-1")
            }
            onScheduleInterview={(msg) => {
              setPrefilledMessage(msg);
              setActiveTab("messages");
            }}
          />
        );

      default:
        return <div className="p-10 text-center">Protocol Node Offline</div>;
    }
  };

  return (
    <Layout
      role={userRole}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      onLogout={handleLogout}
      isVerified={isVerified}
    >
      {renderContent()}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </Layout>
  );
};

export default App;
