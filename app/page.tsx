import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import StorySection from "@/components/landing/StorySection";
import SmartFeatures from "@/components/landing/SmartFeatures";
import AiItineraryPreview from "@/components/landing/AiItineraryPreview";
import InteractiveMapPreview from "@/components/landing/InteractiveMapPreview";
import PersonalizedTravel from "@/components/landing/PersonalizedTravel";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/20 to-white text-slate-900 overflow-x-hidden selection:bg-sky-400/30 selection:text-slate-900">
      {/* Fixed Luxury Navigation Bar */}
      <Navbar />

      <main>
        {/* HERO IMAGE: Full-bleed cinematic visual starring the Travel Compass cloud artwork */}
        <HeroSection />

        {/* STORY: Chapter 01 — The Philosophy of Intelligent Travel */}
        <StorySection />

        {/* FEATURES: Chapter 02 — The Pillars of Intelligence */}
        <SmartFeatures />

        {/* AI ITINERARY: Chapter 03 — The Masterpiece Travel Dossier */}
        <AiItineraryPreview />

        {/* MAP: Chapter 04 — Living Cartography & Spatial Sync */}
        <InteractiveMapPreview />

        {/* PERSONALIZATION: Chapter 05 — The Explorer Personas */}
        <PersonalizedTravel />

        {/* CTA: Chapter 06 — Your Horizon Awaits */}
        <FinalCTA />
      </main>

      {/* Luxury Editorial Footer */}
      <Footer />
    </div>
  );
}
