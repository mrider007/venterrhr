"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { loginUser, clearError } from "@/store/authSlice";
import { formatErrorMessage } from "@/lib/axios";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/ui/logo";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { isAuthenticated, status, error } = useAppSelector((state) => state.auth);

  // Load remembered email and password if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedEmail = localStorage.getItem("venterr_remember_email");
      const savedPassword = localStorage.getItem("venterr_remember_password");
      if (savedEmail) {
        setEmail(savedEmail);
        if (savedPassword) {
          setPassword(savedPassword);
        }
        setRememberMe(true);
      }
    }
  }, []);

  // Redirect to home page if already authenticated or token exists
  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("venterr_token") : null;
    if (isAuthenticated || token) {
      router.replace("/");
    }
  }, [isAuthenticated, router]);

  // Auto-dismiss error banner after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (status === "loading") return;
    if (!email || !password) {
      toast.error("Please fill in both email and password.");
      return;
    }

    if (rememberMe) {
      localStorage.setItem("venterr_remember_email", email.trim());
      localStorage.setItem("venterr_remember_password", password);
    } else {
      localStorage.removeItem("venterr_remember_email");
      localStorage.removeItem("venterr_remember_password");
    }

    dispatch(clearError());
    const result = await dispatch(loginUser({ email: email.trim(), password }));
    if (loginUser.fulfilled.match(result)) {
      toast.success("Welcome back! Redirecting to workspace...");
      router.push("/");
    } else if (loginUser.rejected.match(result)) {
      const errMsg = formatErrorMessage(result.payload || "Login failed. Please check credentials.");
      toast.error(errMsg);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" && status !== "loading") {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const renderErrorText = () => {
    if (!error) return null;
    return formatErrorMessage(error);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-background text-foreground relative overflow-hidden transition-colors duration-300">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-purple/20 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-pink/15 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="p-6 max-w-7xl w-full mx-auto flex items-center justify-between z-10">
        <div className="flex items-center gap-3 select-none">
          <Logo variant="icon" size={38} />
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-foreground">Venterr</span>
            <span className="text-[10px] text-gray-text font-extrabold uppercase tracking-wider">
              For Business
            </span>
          </div>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Login Form Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10">
        <div className="w-full max-w-md bg-card-bg/90 backdrop-blur-xl border border-card-border rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 relative">
          <div className="text-center space-y-2 flex flex-col items-center">
            <Logo variant="full" size={34} className="mb-1" />
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
              Welcome Back
            </h1>
            <p className="text-xs sm:text-sm text-gray-text">
              Log in with your corporate employee credentials to access your workspace.
            </p>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs font-semibold flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex items-center gap-2.5">
                <span className="text-base">⚠️</span>
                <span>{renderErrorText()}</span>
              </div>
              <button
                type="button"
                onClick={() => dispatch(clearError())}
                className="p-1 hover:bg-brand-red/15 rounded-lg transition-colors cursor-pointer"
                title="Dismiss error"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-text">
                Work Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-text pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="employee@company.com"
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-gray-text">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-text pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-3 text-sm rounded-xl bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-text hover:text-foreground transition-colors p-1 cursor-pointer"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me Option */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2.5 text-xs text-gray-text hover:text-foreground cursor-pointer select-none transition-colors">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  onKeyDown={handleKeyDown}
                  className="w-4 h-4 rounded border-card-border bg-background text-brand-purple focus:ring-2 focus:ring-brand-purple/40 accent-brand-purple cursor-pointer transition-all"
                />
                <span className="font-semibold">Remember credentials on this device</span>
              </label>
            </div>

            {/* Aesthetic Sign In Button */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="group relative w-full py-3.5 px-6 bg-brand-purple hover:bg-brand-purple/90 active:scale-[0.98] text-white font-extrabold text-sm rounded-xl shadow-lg shadow-brand-purple/20 hover:shadow-brand-purple/35 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 border border-white/10"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Workspace</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          <div className="text-center pt-2">
            <p className="text-[11px] text-gray-text">
              Invited by your employer? Check your inbox for your workplace invitation link.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-xs font-semibold text-gray-text z-10">
        Venterr for Business • Secure Workspace Authentication
      </footer>
    </div>
  );
}
