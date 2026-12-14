"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Navigation2,
  Route,
  Clock,
  ShieldCheck,
  Compass,
  Layers,
} from "lucide-react";

interface Waypoint {
  id: string;
  name: string;
  category: string;
  time: string;
  x: number; // percentage coordinates on map
  y: number;
  badge: string;
}

const waypoints: Waypoint[] = [
  {
    id: "p1",
    name: "Haneda Airport (HND)",
    category: "Arrival Transit",
    time: "14:30",
    x: 82,
    y: 84,
    badge: "Verified Place",
  },
  {
    id: "p2",
    name: "The Tokyo EDITION, Toranomon",
    category: "Base Hotel",
    time: "16:00",
    x: 58,
    y: 60,
    badge: "Verified Place",
  },
  {
    id: "p3",
    name: "Tokyo Tower Main Deck",
    category: "Sunset Viewpoint",
    time: "17:45",
    x: 52,
    y: 68,
    badge: "Verified Place",
  },
  {
    id: "p4",
    name: "Senso-ji & Asakusa District",
    category: "Dawn Heritage Walk",
    time: "08:30 (Day 2)",
    x: 72,
    y: 28,
    badge: "Verified Place",
  },
  {
    id: "p5",
    name: "Shibuya Sky & Scramble",
    category: "Panoramic Observation",
    time: "13:30 (Day 2)",
    x: 28,
    y: 54,
    badge: "Verified Place",
  },
];

export default function InteractiveMapPreview() {
  const [selectedPoint, setSelectedPoint] = useState<Waypoint>(waypoints[1]);

  return (
    <section id="map" className="relative py-28 sm:py-36 bg-white/40 border-t border-sky-100/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-mono font-bold tracking-[0.25em] uppercase text-sky-700 mb-4 shadow-sm">
            <Route className="w-3.5 h-3.5 text-sky-500" />
            <span>CHAPTER 04 • LIVING CARTOGRAPHY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tightest uppercase text-slate-900 leading-tight mb-6">
            Living Cartography &{" "}
            <span className="bg-gradient-to-r from-sky-600 via-pink-500 to-emerald-600 bg-clip-text text-transparent">
              Spatial Sync.
            </span>
          </h2>
          <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed">
            No disjointed itineraries or impossible transfers. Leaflet & OpenStreetMap cartography verifies genuine coordinates and calculates realistic transit vectors with zero hallucination.
          </p>
        </div>

        {/* Map Canvas Container */}
        <div className="relative rounded-3xl bg-white/90 backdrop-blur-xl border border-white p-4 sm:p-8 shadow-[0_25px_60px_-15px_rgba(186,230,253,0.35)] overflow-hidden">
          {/* Simulated Pastel Luxury Map Surface */}
          <div className="relative w-full h-[460px] sm:h-[560px] bg-gradient-to-br from-sky-50 via-sky-100/40 to-pink-50/50 rounded-2xl overflow-hidden border border-sky-200/70 shadow-inner">
            {/* Topographic and Grid Accents */}
            <svg
              className="absolute inset-0 w-full h-full text-sky-300/20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Simulated Coastline Contour */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
            >
              {/* Landmass shading */}
              <path
                d="M0,0 L1000,0 L1000,450 Q850,420 750,490 T500,600 L0,600 Z"
                fill="rgba(224, 242, 254, 0.45)"
              />
              {/* Coastline glow */}
              <path
                d="M1000,450 Q850,420 750,490 T500,600"
                fill="none"
                stroke="rgba(56, 189, 248, 0.35)"
                strokeWidth="2.5"
              />

              {/* Transit Flight/Train Route Polyline with Animated Dash */}
              <path
                d="M 820,504 L 580,360 L 520,408 L 720,168 L 280,324"
                fill="none"
                stroke="url(#route-glow)"
                strokeWidth="3.5"
                className="animate-route-dash"
              />
              <defs>
                <linearGradient id="route-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#F472B6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#34D399" stopOpacity="0.9" />
                </linearGradient>
              </defs>
            </svg>

            {/* Interactive Waypoint Pins */}
            {waypoints.map((wp) => {
              const isSelected = selectedPoint.id === wp.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => setSelectedPoint(wp)}
                  style={{ left: `${wp.x}%`, top: `${wp.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none focus:ring-2 focus:ring-sky-400 rounded-full z-20 transition-transform duration-300 ${
                    isSelected ? "scale-125 z-30" : "hover:scale-115"
                  }`}
                  aria-label={wp.name}
                >
                  <div className="relative">
                    {/* Pulsing ring for active pin */}
                    {isSelected && (
                      <span className="absolute -inset-2 rounded-full bg-pink-400/40 animate-ping" />
                    )}
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${
                        isSelected
                          ? "bg-gradient-to-br from-sky-400 to-pink-500 text-white ring-4 ring-pink-200 shadow-md"
                          : "bg-white border border-sky-200 text-slate-700 group-hover:border-sky-400"
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Live Floating Waypoint Inspector Card */}
            <div className="absolute top-6 left-6 max-w-xs sm:max-w-sm w-full p-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-sky-100 shadow-xl z-30">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono tracking-widest uppercase text-sky-600 font-bold">
                  {selectedPoint.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  {selectedPoint.badge}
                </span>
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-1">
                {selectedPoint.name}
              </h4>
              <div className="flex items-center gap-3 text-xs text-slate-500 font-mono mt-2">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-pink-500" />
                  {selectedPoint.time}
                </span>
                <span>•</span>
                <span>Optimized Transit Vector</span>
              </div>
            </div>

            {/* Bottom Right Route Intelligence Bar */}
            <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-6 bg-white/90 backdrop-blur-xl px-5 py-3 rounded-2xl border border-sky-100 shadow-sm z-30 text-xs font-mono text-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>5 Waypoints Synced</span>
              </div>
              <div className="h-4 w-px bg-slate-200" />
              <div>0 Conflict Overlaps</div>
              <div className="h-4 w-px bg-slate-200" />
              <div className="text-sky-600 font-semibold">OpenStreetMap Verified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
