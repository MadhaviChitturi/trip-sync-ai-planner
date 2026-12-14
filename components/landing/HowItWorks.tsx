"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, SlidersHorizontal, Sparkles, Navigation } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose Your Destination",
    description:
      "Select any city, region, or hidden gem across the globe. Specify exact travel dates and fellow explorers.",
    icon: MapPin,
    highlight: "Global Coverage",
    accentBg: "from-sky-100 to-sky-50",
    accentColor: "text-sky-600",
  },
  {
    number: "02",
    title: "Tell Us How You Travel",
    description:
      "Calibrate your ideal pace, budget brackets, culinary desires, architectural interests, and accommodation styles.",
    icon: SlidersHorizontal,
    highlight: "Dynamic Preferences",
    accentBg: "from-pink-100 to-pink-50",
    accentColor: "text-pink-600",
  },
  {
    number: "03",
    title: "Let AI Build Your Itinerary",
    description:
      "Our intelligence engine synthesizes your constraints into a harmonious, optimized day-by-day sequence.",
    icon: Sparkles,
    highlight: "Gemini Intelligence",
    accentBg: "from-emerald-100 to-emerald-50",
    accentColor: "text-emerald-600",
  },
  {
    number: "04",
    title: "Explore Your Journey On The Map",
    description:
      "Navigate verified place coordinates, interactive transit routes, timing buffers, and live budget tracking.",
    icon: Navigation,
    highlight: "Interactive Leaflet Maps",
    accentBg: "from-purple-100 to-purple-50",
    accentColor: "text-purple-600",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-28 sm:py-36 bg-transparent overflow-hidden"
    >
      {/* Ambient background pastel glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-sky-200/30 via-pink-200/25 to-emerald-200/25 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-sky-200 text-xs font-semibold tracking-[0.25em] uppercase text-sky-600 mb-4 shadow-sm">
            <span>Seamless Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tightest uppercase text-slate-900 mb-6">
            Your Journey.{" "}
            <span className="pastel-gradient-text">Your Way.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Eliminate hours of fragmented research. Travel Compass transforms your raw aspirations into an orchestrated, realistic itinerary with four effortless steps.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative flex flex-col justify-between p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_10px_30px_-10px_rgba(186,230,253,0.3)] hover:shadow-[0_20px_40px_-10px_rgba(244,114,182,0.25)] hover:border-sky-300 transition-all duration-300"
              >
                {/* Step Number with ambient glow */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-4xl font-extrabold tracking-tight font-mono text-slate-300 group-hover:text-sky-500 transition-colors duration-300">
                    {step.number}
                  </span>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.accentBg} border border-white/60 flex items-center justify-center ${step.accentColor} shadow-sm group-hover:scale-110 transition-all duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-grow">
                  <div className={`text-[11px] uppercase tracking-[0.2em] ${step.accentColor} font-bold mb-2`}>
                    {step.highlight}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 group-hover:text-sky-700 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Bottom line accent */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>Step {idx + 1} of 4</span>
                  <div className="w-2.5 h-2.5 rounded-full bg-sky-200 group-hover:bg-pink-400 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
