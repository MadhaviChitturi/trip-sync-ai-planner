"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertOctagon, RotateCcw, Home, Compass } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Travel Compass Global Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <header className="py-6 px-8 border-b border-slate-200/60 bg-white/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-sky-300 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
            <Compass className="w-4 h-4" />
          </div>
          <span className="font-extrabold tracking-[0.2em] text-sm text-slate-900 uppercase">
            Travel Compass
          </span>
        </div>
      </header>

      <main className="px-6 py-20 max-w-xl mx-auto w-full flex-grow flex flex-col justify-center text-center">
        <div className="rounded-3xl luxury-glass border border-pink-200/80 p-8 sm:p-12 shadow-pastel-glow bg-white/85">
          <div className="w-16 h-16 rounded-2xl bg-pink-50 border border-pink-200 text-pink-600 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <AlertOctagon className="w-8 h-8" />
          </div>

          <span className="text-xs font-mono uppercase tracking-widest text-pink-600 font-bold block mb-2">
            Telemetry Interrupted • Status 500
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase text-slate-900 tracking-tight mb-3">
            Voyage Navigation Error
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            An unforeseen anomaly occurred while calculating your itinerary vectors. Our navigational systems have logged this incident.
          </p>

          {error.digest && (
            <div className="mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200 text-left">
              <span className="text-[10px] font-mono text-slate-500 block uppercase">Error Digest ID</span>
              <code className="text-xs font-mono text-sky-600 break-all">{error.digest}</code>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-pastel-glow hover:scale-105 hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Navigational Vector</span>
            </button>

            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-slate-900 bg-white/80 font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Home className="w-4 h-4" />
              <span>Return to Base</span>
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
