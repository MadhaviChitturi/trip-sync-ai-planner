"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
  Plane,
  Building2,
  Utensils,
  Camera,
  Coins,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

interface ActivityItem {
  time: string;
  title: string;
  category: string;
  duration: string;
  cost: string;
  transit: string;
  badge: "verified" | "ai" | "user";
  icon: React.ElementType;
}

const dayOneActivities: ActivityItem[] = [
  {
    time: "14:30",
    title: "Arrival at Haneda International (HND)",
    category: "Transit",
    duration: "1h 15m",
    cost: "₹0",
    transit: "Tokyo Monorail Express to Hamamatsucho",
    badge: "verified",
    icon: Plane,
  },
  {
    time: "16:00",
    title: "Check-in: The Tokyo EDITION, Toranomon",
    category: "Accommodation",
    duration: "45m",
    cost: "Included",
    transit: "12m taxi from station",
    badge: "verified",
    icon: Building2,
  },
  {
    time: "17:45",
    title: "Sunset Ascent at Tokyo Tower Main Deck",
    category: "Sightseeing",
    duration: "1h 30m",
    cost: "₹1,200",
    transit: "15m scenic stroll through Shiba Park",
    badge: "verified",
    icon: Camera,
  },
  {
    time: "20:00",
    title: "Wagyu Omakase at Ginza Kappo Ukai",
    category: "Dining",
    duration: "2h 00m",
    cost: "₹4,500",
    transit: "10m subway (Hibiya Line)",
    badge: "ai",
    icon: Utensils,
  },
];

const dayTwoActivities: ActivityItem[] = [
  {
    time: "08:30",
    title: "Senso-ji Temple Dawn Walk & Nakamise-dori",
    category: "Culture",
    duration: "2h 00m",
    cost: "Free entry",
    transit: "Early departure before tour crowds",
    badge: "verified",
    icon: Camera,
  },
  {
    time: "11:30",
    title: "Traditional Matcha Tasting at Hatoya Asakusa",
    category: "Culinary",
    duration: "45m",
    cost: "₹900",
    transit: "5m walk",
    badge: "ai",
    icon: Utensils,
  },
  {
    time: "13:30",
    title: "Shibuya Sky Observation Deck & Crossing View",
    category: "Landmark",
    duration: "1h 45m",
    cost: "₹2,200",
    transit: "20m Ginza Line direct to Shibuya",
    badge: "verified",
    icon: Camera,
  },
  {
    time: "19:00",
    title: "Sushi Sawada — Handcrafted Edo-Mae Tasting",
    category: "Fine Dining",
    duration: "2h 15m",
    cost: "₹6,500",
    transit: "15m private transit",
    badge: "ai",
    icon: Utensils,
  },
];

export default function AiItineraryPreview() {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const activities = selectedDay === 1 ? dayOneActivities : dayTwoActivities;

  return (
    <section id="itinerary" className="relative py-28 sm:py-36 bg-transparent overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-mono font-bold tracking-[0.25em] uppercase text-emerald-700 mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>CHAPTER 03 • THE MASTERPIECE DOSSIER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tightest uppercase text-slate-900 leading-tight mb-6">
            The Masterpiece{" "}
            <span className="bg-gradient-to-r from-sky-600 via-pink-500 to-emerald-600 bg-clip-text text-transparent">
              Travel Dossier.
            </span>
          </h2>
          <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed">
            Every itinerary is synthesized as an exquisite publication — orchestrating verified coordinates, realistic transit corridors, and transparent Indian Rupee (₹) allocation.
          </p>
        </div>

        {/* Itinerary Preview Container */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-white/85 backdrop-blur-xl border border-white shadow-[0_25px_60px_-15px_rgba(186,230,253,0.35)] overflow-hidden">
          {/* Trip Header Banner */}
          <div className="bg-gradient-to-r from-sky-50 via-pink-50/40 to-emerald-50/50 border-b border-slate-100 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold tracking-widest uppercase border border-sky-200">
                  Tokyo, Japan
                </span>
                <span className="text-xs font-mono text-slate-500 font-medium">7 Days / 6 Nights</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Modern Tokyo & Cultural Sanctuary Journey
              </h3>
            </div>

            {/* Live budget snapshot */}
            <div className="flex items-center gap-6 bg-white/90 px-5 py-3 rounded-2xl border border-slate-200/80 shadow-sm">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Budget Target
                </div>
                <div className="text-lg font-bold text-slate-900 font-mono">₹75,000</div>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-pink-600 font-semibold">
                  Planned Spend
                </div>
                <div className="text-lg font-bold text-pink-600 font-mono">₹58,500</div>
              </div>
            </div>
          </div>

          {/* Day Selector & Verification Legend */}
          <div className="px-6 sm:px-8 py-4 bg-sky-50/40 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDay(1)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedDay === 1
                    ? "bg-gradient-to-r from-sky-400 to-pink-400 text-white shadow-sm"
                    : "text-slate-600 hover:text-sky-600 hover:bg-white"
                }`}
              >
                Day 01 — Arrival & Toranomon
              </button>
              <button
                type="button"
                onClick={() => setSelectedDay(2)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedDay === 2
                    ? "bg-gradient-to-r from-sky-400 to-pink-400 text-white shadow-sm"
                    : "text-slate-600 hover:text-sky-600 hover:bg-white"
                }`}
              >
                Day 02 — Asakusa & Shibuya
              </button>
            </div>

            {/* Verification Badges Legend */}
            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Place</span>
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 text-pink-700 border border-pink-200">
                <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                <span>AI Suggested</span>
              </span>
            </div>
          </div>

          {/* Activity Timeline List */}
          <div className="p-6 sm:p-8 flex flex-col gap-4">
            {activities.map((act, index) => {
              const Icon = act.icon;
              return (
                <motion.div
                  key={act.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  className="group relative flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl bg-white hover:bg-sky-50/50 border border-slate-100 hover:border-sky-200 shadow-sm hover:shadow-md transition-all duration-300 gap-4"
                >
                  {/* Left: Time & Details */}
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-50 to-pink-50 border border-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
                          {act.time}
                        </span>
                        <h4 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                          {act.title}
                        </h4>
                        {act.badge === "verified" ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            Verified Place
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-full border border-pink-200">
                            <Sparkles className="w-3 h-3 text-pink-500" />
                            AI Suggested
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {act.duration}
                        </span>
                        <span>•</span>
                        <span>{act.transit}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Estimated Cost */}
                  <div className="flex items-center sm:flex-col items-end gap-1 font-mono text-sm font-bold text-slate-700">
                    <span className="text-[10px] uppercase font-sans text-slate-500 font-semibold">
                      Est. Cost
                    </span>
                    <span className="text-sky-600 font-bold">{act.cost}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
