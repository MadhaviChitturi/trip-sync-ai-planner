"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Compass, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function TripsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Trips routing/data error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/30 to-emerald-50/40 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-xl mx-auto w-full flex-grow flex flex-col justify-center text-center">
        <div className="rounded-3xl luxury-glass border border-pink-200/60 p-8 sm:p-12 shadow-pastel-glow bg-white/80">
          <div className="w-16 h-16 rounded-2xl bg-pink-50 border border-pink-200 text-pink-500 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <span className="text-xs font-mono uppercase tracking-widest text-pink-500 font-bold block mb-2">
            Trip Retrieval Disruption
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase text-slate-900 tracking-tight mb-3">
            Unable to Load Journey Dossier
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            We encountered a temporary discrepancy synchronizing this journey&apos;s itinerary and waypoint data.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-pastel-glow hover:opacity-95 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Synchronization</span>
            </button>

            <Link
              href="/trips"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-slate-200 hover:border-sky-300 bg-white/80 text-slate-700 hover:text-slate-900 font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Journeys</span>
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-6 px-8 border-t border-slate-200/60 text-center text-xs text-slate-500">
        Travel Compass Intelligence Planner &copy; {new Date().getFullYear()} • High-Availability Distributed Itinerary Cache
      </footer>
    </div>
  );
}
