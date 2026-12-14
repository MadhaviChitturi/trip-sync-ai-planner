"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles, XCircle, CheckCircle2, MapPin, IndianRupee, Clock, ShieldCheck } from "lucide-react";

export default function StorySection() {
  return (
    <section id="story" className="relative py-28 sm:py-36 bg-white overflow-hidden">
      {/* Subtle pastel ambient backdrop */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-sky-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Chapter Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-mono font-bold tracking-[0.25em] uppercase text-sky-700 mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>CHAPTER 01 • THE PHILOSOPHY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tightest uppercase text-slate-900 leading-tight mb-6">
            Travel Was Never Meant To Be Planned On{" "}
            <span className="bg-gradient-to-r from-sky-600 via-pink-500 to-emerald-600 bg-clip-text text-transparent">
              Twenty Open Tabs.
            </span>
          </h2>

          <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed">
            The modern traveler faces a quiet paradox: boundless access to recommendations, yet absolute exhaustion before the journey even begins.
          </p>
        </div>

        {/* Editorial Pull Quote */}
        <div className="max-w-4xl mx-auto mb-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-sky-50/70 via-pink-50/40 to-emerald-50/50 border border-slate-200/80 shadow-sm relative overflow-hidden text-center">
          <div className="text-5xl sm:text-6xl font-serif text-sky-300 absolute top-4 left-6 pointer-events-none select-none">
            “
          </div>
          <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-800 leading-snug italic relative z-10 px-4">
            A truly great journey is not a rushed sprint across scattered blog bookmarks. It is a spatial harmony — where every morning, midday sanctuary, and twilight dinner flows effortlessly without friction.
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-3 text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
            <Compass className="w-4 h-4 text-sky-600" />
            <span>THE TRAVEL COMPASS CREED</span>
          </div>
        </div>

        {/* The Two Paradigms: Contrast Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Left: The Broken Way */}
          <div className="rounded-3xl p-8 sm:p-10 bg-slate-50/80 border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-100/70 text-pink-700 text-xs font-mono font-bold uppercase tracking-wider mb-6">
                <XCircle className="w-3.5 h-3.5" />
                <span>The Legacy Ordeal</span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                The Chaos of Fragmented Research
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                Hours spent cross-referencing outdated travel blogs, hallucinated AI venues that closed three years ago, blind taxi guesses, and frantic mental currency conversions from Yen, Euros, and Dollars.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3 text-xs text-slate-600">
                  <XCircle className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Phantom Venues:</strong> Generic LLMs invent fictional cafes and hallucinated addresses.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-600">
                  <XCircle className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Transit Sprints:</strong> Unrealistic 5-minute transit assumptions that ruin your day.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-600">
                  <XCircle className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Currency Ambiguity:</strong> Foreign exchange confusion with no native Rupee budget governance.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 text-xs font-mono text-slate-400">
              STATUS: EXHAUSTING & UNRELIABLE
            </div>
          </div>

          {/* Right: The Travel Compass Symphony */}
          <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-white via-sky-50/30 to-emerald-50/30 border-2 border-sky-200/90 shadow-pastel-glow flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-sky-200/30 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-mono font-bold uppercase tracking-wider mb-6">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>The Travel Compass Symphony</span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                Autonomous Spatial Intelligence
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                In seconds, our neural intelligence orchestrates verified OpenStreetMap venues, realistic commute buffers, and locked Indian Rupee financial accountability into an exquisite day-by-day expedition dossier.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Rule 20 Geocoding:</strong> Authentic OpenStreetMap coordinates — never fabricated, zero hallucination.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Circadian Daylight Pacing:</strong> Realistic transit buffers timed to sunrise, twilight, and opening hours.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Native Indian Rupee (₹ INR):</strong> Transparent cost modeling for stays, feasts, passes, and rail.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-sky-100 flex items-center justify-between text-xs font-mono text-sky-700 font-bold relative z-10">
              <span>STATUS: MATHEMATICALLY ORCHESTRATED</span>
              <Sparkles className="w-4 h-4 text-sky-500" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
