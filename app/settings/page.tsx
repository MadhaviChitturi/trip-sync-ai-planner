"use client";

import React, { useState } from "react";
import { Compass, Check, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import { updateUserPreferencesAction } from "@/app/actions/trip-actions";

export default function SettingsPage() {
  const [dietary, setDietary] = useState<string[]>(["None", "Pescatarian"]);
  const [travelStyles, setTravelStyles] = useState<string[]>(["Balanced Discovery"]);
  const [defaultBudget, setDefaultBudget] = useState<number>(50000);
  const [accommodationPref, setAccommodationPref] = useState<string>("Boutique Luxury Hotel");
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateUserPreferencesAction({
      dietaryPreferences: dietary,
      travelStyles,
      accommodationPref,
      defaultBudget,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-20 px-6 sm:px-8 max-w-3xl mx-auto w-full flex-grow">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-600 mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Voyager Profile</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 tracking-tight">
            Travel Preferences
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Preset your default constraints to speed up future AI trip generations.
          </p>
        </div>

        <form onSubmit={handleSave} className="rounded-3xl luxury-glass border border-slate-200/80 p-8 sm:p-10 shadow-pastel-glow bg-white/85 flex flex-col gap-6">
          {isSaved && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Your travel intelligence preferences have been updated.</span>
            </div>
          )}

          <div>
            <label className="text-xs font-mono uppercase text-slate-600 block mb-2">
              Default Baseline Budget (INR ₹)
            </label>
            <input
              type="number"
              value={defaultBudget}
              onChange={(e) => setDefaultBudget(Number(e.target.value))}
              min={1000}
              step={1000}
              className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-xl px-4 py-3 text-sm text-sky-600 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase text-slate-600 block mb-2">
              Default Stay Sanctuary
            </label>
            <select
              value={accommodationPref}
              onChange={(e) => setAccommodationPref(e.target.value)}
              className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm"
            >
              <option value="Boutique Luxury Hotel">Boutique Luxury Hotel</option>
              <option value="Traditional Ryokan / Heritage Inn">Traditional Ryokan / Heritage Inn</option>
              <option value="5-Star Grand Hotel">5-Star Grand Hotel</option>
              <option value="Private Villa / Design Apartment">Private Villa / Design Apartment</option>
            </select>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-mono">
              Auto-calibrated for all new journeys
            </span>
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-pastel-glow hover:scale-105 hover:opacity-95 transition-all"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </main>

      <footer className="py-6 px-8 border-t border-slate-200/60 text-center text-xs text-slate-500">
        <span>Travel Compass • Precision Cartography & Journey Synthesis</span>
      </footer>
    </div>
  );
}
