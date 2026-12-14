import React from "react";
import Link from "next/link";
import { Compass, ArrowRight, MapPinOff } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-20 px-6 max-w-xl mx-auto w-full flex-grow flex flex-col justify-center text-center">
        <div className="rounded-3xl luxury-glass border border-slate-200/80 p-8 sm:p-12 shadow-pastel-glow bg-white/85">
          {/* Compass Graphic */}
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="w-full h-full rounded-full border border-sky-300 bg-sky-50 flex items-center justify-center text-sky-600 shadow-md animate-pulse">
              <MapPinOff className="w-9 h-9" />
            </div>
            <div className="absolute -inset-2 rounded-full border border-sky-300/40 animate-ping pointer-events-none" />
          </div>

          <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-bold block mb-2">
            Error 404 • Uncharted Territory
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase text-slate-900 tracking-tight mb-3">
            Destination Not Found
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-8">
            The coordinates you navigated to do not exist within our global cartographic registry or have been relocated.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/trips"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-pastel-glow hover:scale-105 hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Explore My Vault</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-slate-900 bg-white/80 font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Compass className="w-4 h-4" />
              <span>Compass Home</span>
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
