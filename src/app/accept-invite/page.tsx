"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { acceptInvite, clearError } from "@/store/authSlice";
import { formatErrorMessage } from "@/lib/axios";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/ui/logo";

function AcceptInviteForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [displayHandle, setDisplayHandle] = useState("");
  const [localError, setLocalError] = useState("");

  const { isAuthenticated, status, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    dispatch(clearError());

    if (!token) {
      const err = "Invalid or missing invitation token.";
      setLocalError(err);
      toast.error(err);
      return;
    }
    if (password !== confirmPassword) {
      const err = "Passwords do not match.";
      setLocalError(err);
      toast.error(err);
      return;
    }

    const result = await dispatch(
      acceptInvite({
        token,
        password,
        displayHandle: displayHandle.trim() || undefined,
      })
    );

    if (acceptInvite.fulfilled.match(result)) {
      toast.success("Account set up successfully! Redirecting to workspace...");
      router.push("/");
    } else if (acceptInvite.rejected.match(result)) {
      const errMsg = formatErrorMessage(result.payload || "Failed to accept invitation.");
      toast.error(errMsg);
    }
  };

  const renderErrorText = () => {
    const activeErr = localError || error;
    if (!activeErr) return null;
    return formatErrorMessage(activeErr);
  };

  return (
    <div className="w-full max-w-md bg-card-bg/90 backdrop-blur-xl border border-card-border rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
      <div className="text-center space-y-2 flex flex-col items-center">
        <Logo variant="full" size={34} className="mb-1" />
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
          Join Your Workspace
        </h1>
        <p className="text-xs sm:text-sm text-gray-text">
          Set up your corporate employee account to get started.
        </p>
      </div>

      {(error || localError) && (
        <div className="p-4 rounded-2xl bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs font-semibold flex items-center gap-3">
          <span className="text-base">⚠️</span>
          <span>{renderErrorText()}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="displayHandle" className="text-xs font-bold uppercase tracking-wider text-gray-text">
            Pseudonym / Display Handle (Optional)
          </label>
          <input
            id="displayHandle"
            type="text"
            value={displayHandle}
            onChange={(e) => setDisplayHandle(e.target.value)}
            placeholder="e.g. Amber Birch 42"
            className="w-full px-4 py-3 text-sm rounded-xl bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all duration-200"
          />
          <p className="text-[10px] text-gray-text">Used to keep your posts anonymous on the workspace feed.</p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-gray-text">
            Create Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full px-4 py-3 text-sm rounded-xl bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all duration-200"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="confirmPassword" className="text-xs font-bold uppercase tracking-wider text-gray-text">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full px-4 py-3 text-sm rounded-xl bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all duration-200"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full py-3.5 px-6 bg-brand-purple hover:bg-brand-purple/90 active:scale-[0.98] text-white font-extrabold text-sm rounded-xl shadow-lg shadow-brand-purple/25 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
        >
          {status === "loading" ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              <span>Setting up account...</span>
            </>
          ) : (
            <span>Accept Invitation & Login</span>
          )}
        </button>
      </form>
    </div>
  );
}

export default function AcceptInvitePage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background text-foreground relative overflow-hidden transition-colors duration-300">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-purple/20 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-pink/15 rounded-full filter blur-[120px] pointer-events-none" />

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

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10">
        <Suspense fallback={
          <div className="w-8 h-8 rounded-full border-4 border-brand-purple/20 border-t-brand-purple animate-spin" />
        }>
          <AcceptInviteForm />
        </Suspense>
      </main>

      <footer className="p-6 text-center text-xs font-semibold text-gray-text z-10">
        Venterr for Business • Invitation Setup Portal
      </footer>
    </div>
  );
}
