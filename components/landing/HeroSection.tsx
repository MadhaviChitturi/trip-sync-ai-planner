"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, ChevronDown, MapPin, IndianRupee } from "lucide-react";

export default function HeroSection() {
  const scrollToStory = (e: React.MouseEvent) => {
    e.preventDefault();
    const storyElem = document.getElementById("story");
    if (storyElem) {
      storyElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-gradient-to-b from-sky-100/60 via-pink-50/40 to-white">
      {/* Ambient background glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-r from-sky-200/30 via-pink-200/20 to-emerald-100/25 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Hero Visual Stage */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full flex-grow flex flex-col justify-center items-center text-center relative z-10">
        
        {/* Top Editorial Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-sky-200/80 text-xs font-mono font-bold tracking-[0.2em] text-slate-800 uppercase shadow-sm mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
          <span>TRAVEL COMPASS</span>
          <span className="text-slate-300">•</span>
          <span className="text-sky-700">AUTONOMOUS EXPEDITION ENGINE</span>
          <span className="text-slate-300">•</span>
          <span className="text-pink-600">₹ INR PRECISION</span>
        </motion.div>

        {/* Grand Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tightest uppercase text-slate-900 leading-[0.95] max-w-5xl mb-6"
        >
          Journeys Crafted{" "}
          <span className="bg-gradient-to-r from-sky-600 via-pink-500 to-emerald-600 bg-clip-text text-transparent">
            In The Clouds.
          </span>
        </motion.h1>

        {/* Editorial Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-base sm:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed mb-8"
        >
          An autonomous travel intelligence crafted for the discerning voyager.
          Transform spontaneous wanderlust into verified, spatially orchestrated itineraries calculated precisely in{" "}
          <span className="font-semibold text-slate-900">Indian Rupees (₹ INR)</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full sm:w-auto justify-center"
        >
          <Link
            href="/trips/new"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 text-white font-bold text-sm tracking-wide shadow-pastel-glow hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
          >
            <Compass className="w-4 h-4 text-white group-hover:rotate-45 transition-transform" />
            <span>CRAFT YOUR EXPEDITION (₹ INR)</span>
            <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="#story"
            onClick={scrollToStory}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 font-semibold text-sm tracking-wide border border-slate-200/90 shadow-sm hover:shadow-md hover:border-sky-300 transition-all flex items-center justify-center gap-2"
          >
            <span>DISCOVER THE STORY</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </a>
        </motion.div>

        {/* Cinematic Masterpiece Visual: User's Travel Compass Cloud Artwork */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }}
          className="w-full max-w-5xl relative rounded-3xl overflow-hidden shadow-[0_30px_90px_-20px_rgba(56,189,248,0.35)] border-2 border-white bg-slate-950 group"
        >
          {/* Main Visual Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src="/hero-clouds.jpg"
              alt="Travel Compass — Journeys Crafted in the Clouds"
              fill
              priority
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-1000 ease-out"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />

            {/* Subtle cinematic vignette & pastel lighting accents */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-black/10 pointer-events-none" />
            
            {/* Floating Editorial Badges over the artwork */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white/90 text-[11px] font-mono tracking-widest uppercase border border-white/20 shadow-sm">
                EDITORIAL MASTERPIECE
              </span>
            </div>

            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-3">
              <span className="px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-slate-900 text-[11px] font-mono font-bold tracking-wider uppercase border border-white/60 shadow-sm flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-sky-600" />
                <span>OPENSTREETMAP VERIFIED</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-slate-900 text-[11px] font-mono font-bold tracking-wider uppercase border border-white/60 shadow-sm flex items-center gap-1.5">
                <IndianRupee className="w-3 h-3 text-emerald-600" />
                <span>NATIVE INR ₹</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Cue at Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 flex flex-col items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
      >
        <a
          href="#story"
          onClick={scrollToStory}
          className="flex flex-col items-center gap-1.5 group cursor-pointer"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400 group-hover:text-sky-600 transition-colors">
            Scroll To Discover
          </span>
          <div className="w-7 h-7 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 group-hover:text-sky-600 group-hover:border-sky-300 group-hover:translate-y-0.5 transition-all">
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
