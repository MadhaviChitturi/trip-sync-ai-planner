"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Sparkles, FolderArchive } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative py-32 sm:py-44 bg-gradient-to-b from-white via-sky-50/50 to-pink-50/40 overflow-hidden text-center">
      {/* Ambient ethereal cloud glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-gradient-to-r from-sky-200/40 via-pink-200/30 to-emerald-200/30 opacity-70 blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10 flex flex-col items-center gap-8">
        {/* Animated Compass Emblem */}
        <div className="w-20 h-20 rounded-3xl border-2 border-white bg-white/90 backdrop-blur-xl flex items-center justify-center text-sky-600 shadow-pastel-glow">
          <Compass className="w-10 h-10 animate-spin-slow text-sky-600" />
        </div>

        {/* Section Headline */}
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-mono font-bold tracking-[0.25em] text-sky-700 uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>CHAPTER 06 • YOUR HORIZON AWAITS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tightest leading-[1.05] uppercase text-slate-900">
            The Horizon{" "}
            <span className="bg-gradient-to-r from-sky-600 via-pink-500 to-emerald-600 bg-clip-text text-transparent">
              Is Calling.
            </span>
          </h2>

          <p className="max-w-xl text-base sm:text-xl text-slate-600 font-normal leading-relaxed mt-2">
            No fragmented browser tabs. No blind estimates. Step into a world of verified spatial precision, circadian pacing, and Indian Rupee (₹) certainty.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto justify-center">
          <Link
            href="/trips/new"
            className="w-full sm:w-auto px-10 py-5 rounded-2xl text-sm sm:text-base font-bold tracking-wider uppercase text-white bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 hover:opacity-95 shadow-pastel-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            <span>CRAFT YOUR EXPEDITION (₹ INR)</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>

          <Link
            href="/trips"
            className="w-full sm:w-auto px-8 py-5 rounded-2xl text-sm font-semibold tracking-wide uppercase text-slate-700 hover:text-slate-900 bg-white/90 hover:bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
          >
            <FolderArchive className="w-4 h-4 text-slate-400" />
            <span>EXPLORE TRAVEL VAULT</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
