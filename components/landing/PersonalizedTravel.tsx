"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  Compass,
  Palmtree,
  UtensilsCrossed,
  Landmark,
  Trees,
  Moon,
  Users,
  CheckCircle2,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  tagline: string;
  aiAdaptation: string;
  sampleHighlights: string[];
}

const categories: Category[] = [
  {
    id: "adventure",
    name: "Adventure",
    icon: Compass,
    tagline: "Heart-racing expeditions & wilderness ascents",
    aiAdaptation:
      "Synthesizes terrain elevation, gear checklists, permit requirements, and thrilling peak-hour excursions.",
    sampleHighlights: [
      "Sunrise Alpine Ridge Scramble",
      "Kyoto Bamboo Gorge Kayaking",
      "Hokkaido Powder Snow Trek",
    ],
  },
  {
    id: "relaxation",
    name: "Relaxation",
    icon: Palmtree,
    tagline: "Serene escapes, wellness onsens, and unhurried coastal retreats",
    aiAdaptation:
      "Paces itineraries with mindful 2-3 hour buffers, quiet sanctuary reservations, and sunset viewpoints.",
    sampleHighlights: [
      "Cedar Mineral Hot Springs",
      "Private Coral Shoreline Retreat",
      "Private Zen Garden Meditation",
    ],
  },
  {
    id: "food",
    name: "Food & Gastronomy",
    icon: UtensilsCrossed,
    tagline: "Michelin-starred tasting counters & hidden artisan markets",
    aiAdaptation:
      "Aligns reservations with dietary nuances, local seasonal harvests, and authentic street-market schedules.",
    sampleHighlights: [
      "Morning Seafood Omakase",
      "Artisan Tandoor Tasting Atelier",
      "Historic Tea Ceremony & Wagashi Tasting",
    ],
  },
  {
    id: "culture",
    name: "Culture & Heritage",
    icon: Landmark,
    tagline: "Living history, sacred shrines, and timeless craftsmanship",
    aiAdaptation:
      "Integrates historical context, curatorial museum guides, and early-access temple entries before crowds.",
    sampleHighlights: [
      "Dawn Heritage Walking Tour",
      "Curated National Art Gallery Walk",
      "Master Artisan Heritage Workshop",
    ],
  },
  {
    id: "nature",
    name: "Nature & Wildlife",
    icon: Trees,
    tagline: "Pristine national parks, misty cedar forests, and coastal vistas",
    aiAdaptation:
      "Monitors seasonal blooms, foliage forecasts, and eco-conscious trail pathways.",
    sampleHighlights: [
      "Bamboo Grove Golden Hour Walk",
      "Ancient Forest Canopy Trail",
      "Alpine Mirror Lake Panorama",
    ],
  },
  {
    id: "nightlife",
    name: "Nightlife & City Lights",
    icon: Moon,
    tagline: "Rooftop mixology, neon skyline vistas, and jazz listening bars",
    aiAdaptation:
      "Calculates safe late-night transit connections, table bookings, and dynamic evening timing.",
    sampleHighlights: [
      "52nd Floor Skyline Cocktail Lounge",
      "Historic Alleys & Velvet Vinyl Bar",
      "Panoramic Evening City Walk",
    ],
  },
  {
    id: "budget",
    name: "Smart Budget",
    icon: Wallet,
    tagline: "Maximizing value without sacrificing luxury moments",
    aiAdaptation:
      "Optimizes transit pass viability, off-peak museum passes, and high-value authentic local dining.",
    sampleHighlights: [
      "Regional Rail Pass Yield Optimization",
      "Neighborhood Michelin Bib Gourmand",
      "Complimentary Panoramic Observatories",
    ],
  },
  {
    id: "family",
    name: "Family Travel",
    icon: Users,
    tagline: "Balanced pacing, kid-approved wonders, and stress-free logistics",
    aiAdaptation:
      "Ensures stroller-accessible routes, child-friendly dining menus, and restorative afternoon breaks.",
    sampleHighlights: [
      "Interactive Science & Planetarium Discovery",
      "Whimsical Animation Museum",
      "Botanical Gardens & Wildlife Walk",
    ],
  },
];

export default function PersonalizedTravel() {
  const [activeCategory, setActiveCategory] = useState<Category>(categories[0]);

  return (
    <section
      id="personalized"
      className="relative py-28 sm:py-36 bg-white/40 border-t border-b border-sky-100/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-200/80 text-xs font-mono font-bold tracking-[0.25em] uppercase text-pink-700 mb-4 shadow-sm">
            <span>CHAPTER 05 • THE EXPLORER PERSONAS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tightest uppercase text-slate-900 leading-tight mb-6">
            Crafted To Your{" "}
            <span className="bg-gradient-to-r from-sky-600 via-pink-500 to-emerald-600 bg-clip-text text-transparent">
              Travel Identity.
            </span>
          </h2>
          <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed">
            Every traveler carries a unique tempo. Explore how our neural intelligence tunes its spatial sequencing, sanctuary selections, and Indian Rupee (₹) budget distribution to your archetype.
          </p>
        </div>

        {/* Category Pill Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                  isSelected
                    ? "bg-gradient-to-r from-sky-400 via-pink-400 to-emerald-400 text-white shadow-[0_4px_15px_rgba(56,189,248,0.35)] scale-105"
                    : "bg-white/80 text-slate-700 hover:text-sky-600 hover:bg-white border border-slate-200 shadow-sm"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Category Preview Display */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="p-8 sm:p-12 rounded-3xl bg-white/90 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_rgba(186,230,253,0.35)]"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-100 to-pink-100 border border-sky-200 flex items-center justify-center text-sky-600 flex-shrink-0 shadow-sm">
                    <activeCategory.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                      {activeCategory.name} Focus
                    </h3>
                    <p className="text-sm sm:text-base text-pink-600 font-semibold">
                      {activeCategory.tagline}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-xl bg-sky-50 border border-sky-100 text-xs font-mono font-medium text-sky-700 self-start shadow-sm">
                  AI Calibrated Preset
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                {/* AI Rule Tuning */}
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 mb-3">
                    Algorithmic Adaptation
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed bg-sky-50/60 p-5 rounded-2xl border border-sky-100/70">
                    {activeCategory.aiAdaptation}
                  </p>
                </div>

                {/* Sample Curated Highlights */}
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 mb-3">
                    Sample Curated Experiences
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {activeCategory.sampleHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-slate-800 bg-white/95 px-4 py-3 rounded-xl border border-slate-100 shadow-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
