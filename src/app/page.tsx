"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { logout } from "@/store/authSlice";
import {
  fetchOverview,
  fetchDepartments,
  fetchConcerns,
  fetchEngagement,
} from "@/store/dashboardSlice";

import { toast } from "react-hot-toast";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/ui/logo";
import { OverviewTab } from "@/components/dashboard/OverviewTab";
import { DepartmentsTab } from "@/components/dashboard/DepartmentsTab";
import { ConcernsTab } from "@/components/dashboard/ConcernsTab";
import { EngagementTab } from "@/components/dashboard/EngagementTab";
import { MembersTab } from "@/components/dashboard/MembersTab";

export default function DashboardHome() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { isAuthenticated, profile, role, business } = useAppSelector((state) => state.auth);
  const { loading, error } = useAppSelector((state) => state.dashboard);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Route protection: redirect to /login immediately if not logged in
  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("venterr_token") : null;
    if (!token && !isAuthenticated) {
      router.replace("/login");
    } else {
      setIsCheckingAuth(false);
    }
  }, [isAuthenticated, router]);

  // Sync tab with URL query parameter
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab) {
        setActiveTab(tab);
      }
    }
  }, []);

  // Fetch live dashboard analytics from Redux on mount
  useEffect(() => {
    if (isAuthenticated || (typeof window !== "undefined" && localStorage.getItem("venterr_token"))) {
      dispatch(fetchOverview());
      dispatch(fetchDepartments());
      dispatch(fetchConcerns());
      dispatch(fetchEngagement());
    }
  }, [dispatch, isAuthenticated]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tabId);
      window.history.pushState({}, "", url.pathname + url.search);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    toast("Logged out of workspace.", { icon: "ℹ️" });
    router.push("/login");
  };

  const currentRole = role || profile?.businessRole || "employee";
  const canViewMembers = currentRole === "admin" || currentRole === "moderator";

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "departments", label: "Departments", icon: "🏢" },
    { id: "concerns", label: "Pain Points", icon: "⚠️" },
    { id: "engagement", label: "Engagement", icon: "📈" },
    ...(canViewMembers ? [{ id: "members", label: "Directory & Invites", icon: "👥" }] : []),
  ];

  const businessName = business?.name || (profile?.businessId ? `Business #${profile.businessId}` : "Workspace Dashboard");

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground transition-colors duration-300">
        <div className="flex flex-col items-center gap-3 select-none">
          <Logo variant="icon" size={48} className="animate-pulse" />
          <div className="w-5 h-5 rounded-full border-2 border-brand-purple/20 border-t-brand-purple animate-spin mt-2" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300 font-sans">
      {/* Top Header bar */}
      <header className="sticky top-0 z-50 bg-card-bg/90 backdrop-blur-xl border-b border-card-border px-3 sm:px-6 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo Section */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Logo variant="icon" size={32} />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-base sm:text-lg font-black tracking-tight text-foreground">Venterr</span>
                <Badge level="low" label="HR PORTAL" />
              </div>
              <span className="text-[9px] sm:text-[10px] text-gray-text font-bold uppercase tracking-wider">
                Corporate Workspace
              </span>
            </div>
          </div>

          {/* Org details, Theme Toggle & Logout */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex flex-col text-right">
              <div className="text-xs font-extrabold text-foreground truncate max-w-[180px] sm:max-w-xs">
                {businessName}
              </div>
              <div className="text-[10px] text-gray-text font-bold uppercase tracking-wider mt-0.5">
                {profile?.email ? `${profile.email} (${currentRole})` : `${currentRole} role`}
              </div>
            </div>

            <ThemeToggle />

            <button
              onClick={handleLogout}
              className="px-2.5 sm:px-3 py-1.5 text-xs font-extrabold text-brand-red bg-brand-red/10 hover:bg-brand-red/20 active:scale-95 rounded-xl transition-all cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Sub-header (Tabs) */}
      <div className="bg-card-bg/60 border-b border-card-border sticky top-[57px] sm:top-[65px] z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-2 sm:px-6">
          <div className="flex overflow-x-auto no-scrollbar gap-1.5 sm:gap-2 py-2 sm:py-2.5 whitespace-nowrap px-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-black rounded-xl transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-purple/40 ${
                  activeTab === tab.id
                    ? "bg-brand-purple/10 text-brand-purple border border-brand-purple/25 shadow-sm"
                    : "text-gray-text hover:bg-gray-light/10 border border-transparent"
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Title Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-lg sm:text-2xl font-black tracking-tight text-foreground capitalize">
              {activeTab === "concerns" ? "Pain Points" : activeTab === "members" ? "Directory & Invites" : activeTab} Analysis
            </h1>
            <p className="text-xs text-gray-text mt-0.5">
              Anonymous, aggregated insights from corporate listening sessions and workspace activity.
            </p>
          </div>
        </div>

        {/* Loading, Error and Active Tab Content */}
        {error && (
          <div className="h-[280px] sm:h-[300px] w-full flex flex-col items-center justify-center text-center p-4 sm:p-6 bg-brand-red/5 border border-brand-red/10 rounded-2xl gap-3">
            <span className="text-3xl">⚠️</span>
            <h3 className="text-sm sm:text-base font-bold text-foreground">Data Fetching Failed</h3>
            <p className="text-xs text-gray-text max-w-sm">{error}</p>
            <button
              onClick={() => {
                dispatch(fetchOverview());
                dispatch(fetchDepartments());
                dispatch(fetchConcerns());
                dispatch(fetchEngagement());
              }}
              className="mt-2 px-4 py-2 bg-brand-purple text-white text-xs font-black rounded-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-md shadow-brand-purple/20"
            >
              Retry Connection
            </button>
          </div>
        )}

        {!error && (
          <div className="relative">
            {loading && (
              <div className="absolute top-[-12px] inset-x-0 h-1 bg-brand-purple/10 overflow-hidden z-40 rounded-full">
                <div className="h-full bg-brand-purple w-[25%] rounded-full animate-loading-bar" />
              </div>
            )}

            <div className={`transition-all duration-300 ${loading ? "opacity-60 filter blur-[1px]" : "opacity-100"}`}>
              {activeTab === "overview" && <OverviewTab />}
              {activeTab === "departments" && <DepartmentsTab />}
              {activeTab === "concerns" && <ConcernsTab />}
              {activeTab === "engagement" && <EngagementTab />}
              {activeTab === "members" && canViewMembers && <MembersTab />}
            </div>
          </div>
        )}
      </main>

      {/* Footer bar */}
      <footer className="border-t border-card-border bg-card-bg/40 px-3 sm:px-6 py-4 sm:py-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-semibold text-gray-text">
          <div className="flex items-center gap-2 flex-wrap">
            <Logo variant="icon" size={18} />
            <span>
              Venterr Happiness Index™ • Anonymous & Aggregated Corporate Analytics.
            </span>
          </div>
          <span className="text-[10px] text-gray-light">
            © TechyMonks FZ-LLC
          </span>
        </div>
      </footer>
    </div>
  );
}
