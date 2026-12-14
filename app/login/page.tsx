"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Compass, ArrowRight, Lock, Mail, Sparkles, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useToast } from "@/components/ui/Toast";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/trips";
  const { showToast } = useToast();

  const [email, setEmail] = useState("voyager@travelcompass.ai");
  const [password, setPassword] = useState("••••••••");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (res?.error) {
        showToast("error", "Authentication Failed", res.error || "Check credentials and try again.");
      } else {
        showToast("success", "Welcome Aboard", `Authenticated as ${email}`);
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      showToast("error", "Network Error", "Unable to establish secure telemetry.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoSignIn = async () => {
    setIsLoading(true);
    try {
      const res = await signIn("credentials", {
        email: "alexandre.moreau@travelcompass.ai",
        password: "demo-voyager-password",
        redirect: false,
        callbackUrl,
      });

      if (res?.error) {
        showToast("error", "Demo Access Error", res.error);
      } else {
        showToast("success", "VIP Voyager Access", "Logged in as Alexandre Moreau");
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      showToast("error", "Authentication Error", "Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-3xl luxury-glass border border-slate-200/80 p-8 sm:p-10 shadow-pastel-glow bg-white/85">
      <div className="flex flex-col items-center text-center gap-3 mb-8">
        <div className="w-14 h-14 rounded-full border border-sky-300 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
          <Compass className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-extrabold uppercase text-slate-900 tracking-tight">
          Welcome Back
        </h1>
        <p className="text-xs text-slate-500">
          Access your personal travel vault, curated departures, and intelligent sync.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="text-xs font-mono uppercase text-slate-600 block mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-mono uppercase text-slate-600 block mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-pastel-glow hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Authenticating...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Quick Demo Access */}
      <div className="mt-4">
        <button
          type="button"
          onClick={handleQuickDemoSignIn}
          disabled={isLoading}
          className="w-full py-2.5 rounded-xl border border-sky-300 bg-sky-50/80 hover:bg-sky-100/80 text-sky-700 font-semibold text-xs tracking-wider transition-colors flex items-center justify-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Instant VIP Voyager Access</span>
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-500">
        <span>Don&apos;t have an account? </span>
        <Link href="/register" className="text-sky-600 hover:underline font-semibold">
          Create an account
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-md mx-auto w-full flex-grow flex flex-col justify-center">
        <Suspense
          fallback={
            <div className="rounded-3xl luxury-glass border border-slate-200/80 p-12 text-center text-slate-500 flex flex-col items-center justify-center gap-3 bg-white/80">
              <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
              <p className="text-xs font-mono uppercase tracking-wider">Loading Voyager Portal...</p>
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </main>

      <footer className="py-6 px-8 border-t border-slate-200/60 text-center text-xs text-slate-500">
        <span>Travel Compass • Precision Cartography & Journey Synthesis</span>
      </footer>
    </div>
  );
}
