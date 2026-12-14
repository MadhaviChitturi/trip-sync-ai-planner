"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Compass, ShieldCheck } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-white/90 border-t border-sky-100 pt-20 pb-12 text-slate-600 text-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-slate-100">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-sky-300 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold tracking-[0.2em] text-sm text-slate-900 uppercase">
                  Travel Compass
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-sky-600 font-semibold">
                  AI Travel Intelligence
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              An intelligent travel companion converting personal preferences into cinematic, verified itineraries. Day-by-day precision, OpenStreetMap geocoding, and conversational itinerary modification.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <span className="block text-xs uppercase font-bold tracking-wider text-slate-800 mb-3">
                The Compass Dispatch
              </span>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 px-4 py-3 rounded-xl border border-emerald-200">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>You are subscribed to curated travel intelligence dispatches.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 transition-colors shadow-sm"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-pink-400 hover:from-sky-500 hover:to-pink-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm flex-shrink-0"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Product Links */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-900 mb-2">
              Product
            </span>
            <Link href="#how-it-works" className="text-slate-600 hover:text-sky-600 transition-colors">
              How It Works
            </Link>
            <Link href="#personalized" className="text-slate-600 hover:text-sky-600 transition-colors">
              Adaptive Intelligence
            </Link>
            <Link href="#itinerary" className="text-slate-600 hover:text-sky-600 transition-colors">
              Tokyo 7-Day Preview
            </Link>
            <Link href="#map" className="text-slate-600 hover:text-sky-600 transition-colors">
              Spatial Routing
            </Link>
            <Link href="/trips/new" className="text-sky-600 font-semibold hover:underline">
              Trip Planner
            </Link>
          </div>

          {/* Company Links */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-900 mb-2">
              Company
            </span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">About Compass</span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Editorial Standards</span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Careers</span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Press & Media</span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Security & Privacy</span>
          </div>

          {/* Support & Legal */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase font-bold tracking-wider text-slate-900 mb-2">
              Legal & Trust
            </span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Data Verification Policy</span>
            <span className="text-slate-600 hover:text-sky-600 transition-colors cursor-pointer">Cookie Preferences</span>

            {/* Systems Status Indicator */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All AI Systems Operational</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            &copy; {new Date().getFullYear()} Travel Compass Inc. All rights reserved. Plan Less. Travel More.
          </div>
          <div className="flex items-center gap-6">
            <span>Latitude 35.6762° N</span>
            <span>Longitude 139.6503° E</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
