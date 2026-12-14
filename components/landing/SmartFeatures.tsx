"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Map,
  IndianRupee,
  MessageSquareCode,
  BookmarkCheck,
  Compass,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Rule 20 Spatial Authenticity",
    description:
      "Server-side OpenStreetMap & Nominatim verification guarantees every venue exists. Fictional places receive strict null coordinates — never hallucinated.",
    highlight: "Zero Fictional Maps",
    bg: "from-emerald-100 to-emerald-50",
    color: "text-emerald-700",
  },
  {
    icon: IndianRupee,
    title: "Native INR (₹) Financial Modeling",
    description:
      "Calculated in Indian Rupees for real-world budgeting. Accurately predicts entry tickets, street-side gastronomy, Michelin dining, and transit corridors.",
    highlight: "Rupee Precision",
    bg: "from-sky-100 to-sky-50",
    color: "text-sky-700",
  },
  {
    icon: Clock,
    title: "Circadian Chrono-Spatial Flow",
    description:
      "Daylight-aware scheduling with authentic commute buffers. Balances high-energy landmarks with leisurely afternoon breathers and golden-hour vistas.",
    highlight: "Pacing Harmony",
    bg: "from-pink-100 to-pink-50",
    color: "text-pink-700",
  },
  {
    icon: MessageSquareCode,
    title: "Autonomous Conversational Tuning",
    description:
      "Recalibrate any day on the fly. Simply instruct the AI: 'Make Day 2 under ₹5,000' or 'Swap the gallery for an outdoor garden' for instant re-synthesis.",
    highlight: "Natural Language AI",
    bg: "from-purple-100 to-purple-50",
    color: "text-purple-700",
  },
  {
    icon: Map,
    title: "Living OpenStreetMap Cartography",
    description:
      "High-precision Leaflet vector tiles with pinpoint numbered waypoints, distance calculations, and interactive destination inspection.",
    highlight: "Global Vectors",
    bg: "from-amber-100 to-amber-50",
    color: "text-amber-700",
  },
  {
    icon: BookmarkCheck,
    title: "Travel Vault & Dossier Export",
    description:
      "Persist your journeys in a personal travel vault. Export full trip dossiers, print custom travel books, or share live links with traveling companions.",
    highlight: "Cloud & Local Vault",
    bg: "from-teal-100 to-teal-50",
    color: "text-teal-700",
  },
];

export default function SmartFeatures() {
  return (
    <section id="features" className="relative py-28 sm:py-36 bg-slate-50/50 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-sky-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Chapter Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200/80 text-xs font-mono font-bold tracking-[0.25em] uppercase text-sky-700 mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>CHAPTER 02 • THE PILLARS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tightest uppercase text-slate-900 leading-tight mb-6">
            Engineered With{" "}
            <span className="bg-gradient-to-r from-sky-600 via-pink-500 to-emerald-600 bg-clip-text text-transparent">
              Editorial Precision.
            </span>
          </h2>
          <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed">
            Six architectural foundations designed to elevate your journey from spontaneous wanderlust to mathematically orchestrated reality.
          </p>
        </div>

        {/* 6 Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-sm hover:shadow-pastel-glow hover:border-sky-300 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.bg} border border-white/60 flex items-center justify-center ${feat.color} shadow-sm group-hover:scale-110 transition-all duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold group-hover:text-pink-600 transition-colors">
                      {feat.highlight}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-700 transition-colors tracking-tight">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold text-sky-600 group-hover:text-pink-600 transition-colors">
                  <span>EXPEDITION CAPABILITY</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
