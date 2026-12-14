"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Compass, ArrowRight, Lock, Mail, User, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useToast } from "@/components/ui/Toast";

export default function RegisterPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [name, setName] = useState("Alexandre Moreau");
  const [email, setEmail] = useState("voyager@travelcompass.ai");
  const [password, setPassword] = useState("••••••••");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Sign in or register credentials
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl: "/trips",
      });

      if (res?.error) {
        showToast("error", "Registration Error", res.error);
      } else {
        showToast("success", "Account Created", `Welcome to Travel Compass, ${name}`);
        router.push("/trips");
        router.refresh();
      }
    } catch {
      showToast("error", "Error", "Could not establish membership.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-md mx-auto w-full flex-grow flex flex-col justify-center">
        <div className="rounded-3xl luxury-glass border border-slate-200/80 p-8 sm:p-10 shadow-pastel-glow bg-white/85">
          <div className="flex flex-col items-center text-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-full border border-sky-300 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
              <Compass className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold uppercase text-slate-900 tracking-tight">
              Join Travel Compass
            </h1>
            <p className="text-xs text-slate-500">
              Unlock personalized AI itineraries, verified places, and smart tracking.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-mono uppercase text-slate-600 block mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={isLoading}
                  className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm transition-colors"
                />
              </div>
            </div>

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
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-500">
            <span>Already have an account? </span>
            <Link href="/login" className="text-sky-600 hover:underline font-semibold">
              Sign In
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-6 px-8 border-t border-slate-200/60 text-center text-xs text-slate-500">
        <span>Travel Compass • Precision Cartography & Journey Synthesis</span>
      </footer>
    </div>
  );
}
