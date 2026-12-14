"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Sparkles, Compass } from "lucide-react";

const travelerPerspectives = [
  {
    author: "Elena Rostova",
    role: "Architectural Historian & Solo Explorer",
    location: "Vienna, Austria",
    quote:
      "Travel Compass eliminated the chaos of cross-referencing transit timetables and opening hours. The Kyoto walking sequence felt as if an experienced resident curated every step.",
    tag: "Solo Cultural Expedition",
  },
  {
    author: "Marcus Vance",
    role: "Culinary Writer & Gastronomy Enthusiast",
    location: "San Francisco, USA",
    quote:
      "The AI respects pacing. Instead of packing 10 tourist traps into one afternoon, it grouped local culinary artisans logically with verified reservations and realistic walking buffers.",
    tag: "Gastronomic Journey",
  },
  {
    author: "Amina & Tariq Al-Mansoor",
    role: "Multigenerational Family Travelers",
    location: "Dubai, UAE",
    quote:
      "Planning for different age groups usually creates friction. The conversational refinement let us dial back physical intensity on Day 4 without dismantling the entire week.",
    tag: "Family Logistics Optimization",
  },
];

export default function SocialProof() {
  return (
    <section className="relative py-28 sm:py-36 bg-white/40 border-t border-b border-sky-100/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-pink-200 text-xs font-semibold tracking-[0.25em] uppercase text-pink-600 mb-4 shadow-sm">
            <Compass className="w-3.5 h-3.5" />
            <span>Traveler Perspectives</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tightest uppercase text-slate-900 mb-6">
            Designed For{" "}
            <span className="pastel-gradient-text">Discerning Explorers.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            How intelligent orchestration transforms travel planning from a stressful chore into an art form.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {travelerPerspectives.map((item, index) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="flex flex-col justify-between p-8 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 shadow-[0_10px_30px_-10px_rgba(186,230,253,0.3)] hover:shadow-[0_20px_40px_-10px_rgba(244,114,182,0.25)] hover:border-pink-300 transition-all duration-300"
            >
              <div>
                <Quote className="w-8 h-8 text-pink-400/50 mb-6" />
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic mb-8">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col gap-1">
                <span className="text-sm font-bold text-slate-900">{item.author}</span>
                <span className="text-xs text-slate-500">{item.role}</span>
                <div className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-mono text-sky-600 font-bold uppercase">
                  <Sparkles className="w-3 h-3" />
                  <span>{item.tag}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
