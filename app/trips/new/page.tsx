"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Calendar,
  Users,
  IndianRupee,
  Gauge,
  Sparkles,
  Utensils,
  Hotel,
  Check,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { generateTripAction } from "@/app/actions/trip-actions";

// Quick pick destination presets
const popularDestinations = [
  "Tokyo, Japan",
  "Paris, France",
  "Kyoto, Japan",
  "Amalfi Coast, Italy",
  "Reykjavik, Iceland",
  "New York City, USA",
];

const travelStyles = [
  {
    id: "Relaxed",
    title: "Relaxed & Mindful",
    description: "2-3 leisurely experiences per day, generous breaks, and unhurried dining.",
  },
  {
    id: "Balanced",
    title: "Balanced Discovery",
    description: "The golden mean. Seamless transitions, iconic landmarks, and local gems.",
  },
  {
    id: "FastPaced",
    title: "High Paced Explorer",
    description: "Packed itineraries, early starts, and maximized landmark coverage.",
  },
];

const interestOptions = [
  "Food & Gastronomy",
  "Architecture & Design",
  "Ancient Shrines & History",
  "Nature & Scenic Treks",
  "Modern & Digital Art",
  "Photography Hotspots",
  "Nightlife & Rooftops",
  "Local Markets & Shopping",
];

const dietaryOptions = [
  "No Restrictions",
  "Vegetarian",
  "Vegan",
  "Halal",
  "Gluten-Free",
  "Pescatarian",
  "Dairy-Free",
];

const accommodationOptions = [
  {
    id: "Boutique Luxury Hotel",
    title: "Boutique Luxury Hotel",
    desc: "Intimate design-forward properties in prime central quarters.",
  },
  {
    id: "Traditional Ryokan / Heritage Inn",
    title: "Traditional Heritage Inn / Ryokan",
    desc: "Authentic tatami suites, cedar baths, and kaiseki dining.",
  },
  {
    id: "5-Star Grand Hotel",
    title: "5-Star Grand Hotel",
    desc: "World-class concierge services, skyline lounges, and spa sanctuaries.",
  },
  {
    id: "Private Villa / Design Apartment",
    title: "Scenic Villa or Luxury Apartment",
    desc: "Spacious residential seclusion with panoramic nature or city vistas.",
  },
];

export default function NewTripPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const totalSteps = 8;

  // Form State
  const [destination, setDestination] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("2026-10-10");
  const [endDate, setEndDate] = useState<string>("2026-10-17");
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [budget, setBudget] = useState<number>(50000);
  const [currency] = useState<string>("INR");
  const [travelStyle, setTravelStyle] = useState<string>("Balanced");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Food & Gastronomy",
    "Architecture & Design",
  ]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>(["No Restrictions"]);
  const [accommodationPref, setAccommodationPref] = useState<string>("Boutique Luxury Hotel");

  // Loading generation state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationMilestone, setGenerationMilestone] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const toggleDietary = (diet: string) => {
    if (diet === "No Restrictions") {
      setSelectedDietary(["No Restrictions"]);
      return;
    }
    const filtered = selectedDietary.filter((d) => d !== "No Restrictions");
    if (filtered.includes(diet)) {
      const next = filtered.filter((d) => d !== diet);
      setSelectedDietary(next.length === 0 ? ["No Restrictions"] : next);
    } else {
      setSelectedDietary([...filtered, diet]);
    }
  };

  const isStepValid = currentStep === 1 ? destination.trim().length >= 2 : true;

  const handleNext = () => {
    if (!isStepValid) return;
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMessage(null);

    // Milestones animation simulation
    const interval = setInterval(() => {
      setGenerationMilestone((prev) => (prev < 3 ? prev + 1 : prev));
    }, 900);

    try {
      const payload = {
        destination,
        startDate,
        endDate,
        travelersCount,
        budget,
        currency,
        travelStyle,
        interests: selectedInterests.length > 0 ? selectedInterests : ["Culture & Sightseeing"],
        dietaryPrefs: selectedDietary,
        accommodationPref,
      };

      const result = await generateTripAction(payload);
      clearInterval(interval);

      if (result.success && result.data?.tripId) {
        setGenerationMilestone(3);
        setTimeout(() => {
          router.push(`/trips/${result.data?.tripId}`);
        }, 600);
      } else {
        setIsGenerating(false);
        setErrorMessage(result.error || "Failed to generate trip itinerary. Please try again.");
      }
    } catch (err: unknown) {
      clearInterval(interval);
      setIsGenerating(false);
      setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred");
    }
  };

  const milestones = [
    "Synthesizing destination geometry & local seasonal highlights...",
    "Optimizing transit corridors & realistic walking buffers...",
    "Verifying Google Maps coordinates & opening hours...",
    "Harmonizing daily budget allocations & final itinerary...",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-20 px-6 sm:px-8 max-w-4xl mx-auto w-full flex-grow flex flex-col justify-center">
        {/* Step Progress Header */}
        <div className="mb-10">
          <div className="flex items-center justify-between text-xs font-mono tracking-widest text-slate-500 mb-3">
            <span className="uppercase text-sky-600 font-bold">
              Step 0{currentStep} of 0{totalSteps}
            </span>
            <span>{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden border border-slate-200">
            <motion.div
              className="h-full bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 rounded-full shadow-pastel-glow"
              initial={{ width: "12.5%" }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Wizard Card */}
        <div className="relative rounded-3xl luxury-glass border border-slate-200/80 p-8 sm:p-12 shadow-pastel-glow bg-white/85">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 text-sm">
              {errorMessage}
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* STEP 1: DESTINATION */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>Destination</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    Where would you like to journey?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Enter any city, coastal region, or province worldwide.
                  </p>
                </div>

                <div className="relative mt-2">
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Rome, Italy or Delhi, India or Tokyo, Japan"
                    className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-2xl px-5 py-4 text-base sm:text-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm"
                  />
                </div>

                {/* Quick select pills */}
                <div>
                  <span className="text-xs uppercase font-mono text-slate-500 block mb-2">
                    Popular Destinations
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {popularDestinations.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setDestination(city)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                          destination === city
                            ? "bg-gradient-to-r from-sky-500 to-pink-500 text-white font-bold shadow-pastel-glow"
                            : "bg-white/90 text-slate-700 hover:text-slate-900 border border-slate-200 shadow-sm hover:border-sky-300"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: DATES */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>Travel Timing</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    When are you planning to travel?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Select your departure and return dates for seasonal optimization.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono uppercase text-slate-500">
                      Departure Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="bg-white border border-slate-200 focus:border-sky-400 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono uppercase text-slate-500">
                      Return Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="bg-white border border-slate-200 focus:border-sky-400 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-200/50 shadow-sm"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: TRAVELERS */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <Users className="w-4 h-4" />
                    <span>Party Size</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    How many explorers in your party?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    We tailor venue capacities, reservations, and group logistics.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
                  {[
                    { count: 1, label: "Solo Voyager" },
                    { count: 2, label: "Couple / Duo" },
                    { count: 4, label: "Family (4)" },
                    { count: 6, label: "Group (6+)" },
                  ].map((p) => (
                    <button
                      key={p.count}
                      type="button"
                      onClick={() => setTravelersCount(p.count)}
                      className={`p-6 rounded-2xl border text-center transition-all ${
                        travelersCount === p.count
                          ? "bg-gradient-to-b from-sky-50 to-pink-50 border-sky-400 shadow-pastel-glow scale-105"
                          : "bg-white/80 border-slate-200 hover:border-sky-300 shadow-sm"
                      }`}
                    >
                      <div className="text-3xl font-extrabold font-mono text-sky-600 mb-1">
                        {p.count}
                      </div>
                      <div className="text-xs font-semibold text-slate-700">{p.label}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 4: BUDGET */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <IndianRupee className="w-4 h-4" />
                    <span>Target Budget (INR ₹)</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    What is your total target budget?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Excludes international airfare. Covers activities, dining, and transit in Indian Rupees (₹).
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-white border border-slate-200 shadow-sm text-slate-800 font-mono font-bold text-base flex-shrink-0">
                    <span className="text-lg text-sky-600 font-bold">₹</span>
                    <span>INR</span>
                  </div>

                  <input
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    min={1000}
                    step={1000}
                    className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-2xl px-5 py-4 text-2xl font-bold font-mono text-sky-600 focus:outline-none shadow-sm"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {[25000, 50000, 100000, 250000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setBudget(amt)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                        budget === amt
                          ? "bg-gradient-to-r from-sky-500 to-pink-500 text-white shadow-pastel-glow"
                          : "bg-white/80 text-slate-600 hover:text-slate-900 border border-slate-200 shadow-sm hover:border-sky-300"
                      }`}
                    >
                      ₹{amt.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 5: TRAVEL STYLE */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <Gauge className="w-4 h-4" />
                    <span>Pacing & Style</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    Select your preferred travel pace
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Calibrates daily transit buffers, activity counts, and rest periods.
                  </p>
                </div>

                <div className="flex flex-col gap-3 mt-2">
                  {travelStyles.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setTravelStyle(s.id)}
                      className={`p-5 rounded-2xl border text-left transition-all ${
                        travelStyle === s.id
                          ? "bg-gradient-to-r from-sky-50 to-pink-50 border-sky-400 shadow-pastel-glow"
                          : "bg-white/80 border-slate-200 hover:border-sky-300 shadow-sm"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-base font-bold text-slate-900">{s.title}</span>
                        {travelStyle === s.id && <Check className="w-4 h-4 text-sky-600" />}
                      </div>
                      <p className="text-xs text-slate-500">{s.description}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 6: INTERESTS */}
            {currentStep === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Passions & Vibes</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    What experiences excite you most?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Select all that apply to guide AI venue selection.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {interestOptions.map((item) => {
                    const isSelected = selectedInterests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInterest(item)}
                        className={`flex items-center justify-between p-4 rounded-xl border text-left text-sm font-semibold transition-all ${
                          isSelected
                            ? "bg-sky-50 border-sky-400 text-sky-700 shadow-sm"
                            : "bg-white/80 border-slate-200 text-slate-700 hover:text-slate-900 hover:border-sky-300 shadow-sm"
                        }`}
                      >
                        <span>{item}</span>
                        {isSelected && <Check className="w-4 h-4 text-sky-600" />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 7: DIETARY */}
            {currentStep === 7 && (
              <motion.div
                key="step7"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <Utensils className="w-4 h-4" />
                    <span>Culinary Profile</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    Any dietary requirements?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Our intelligence engine checks menus and reservations accordingly.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                  {dietaryOptions.map((diet) => {
                    const isSelected = selectedDietary.includes(diet);
                    return (
                      <button
                        key={diet}
                        type="button"
                        onClick={() => toggleDietary(diet)}
                        className={`p-3.5 rounded-xl border text-center text-xs font-semibold transition-all ${
                          isSelected
                            ? "bg-pink-50 border-pink-400 text-pink-700 shadow-sm"
                            : "bg-white/80 border-slate-200 text-slate-700 hover:text-slate-900 hover:border-pink-300 shadow-sm"
                        }`}
                      >
                        {diet}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 8: ACCOMMODATION */}
            {currentStep === 8 && (
              <motion.div
                key="step8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <Hotel className="w-4 h-4" />
                    <span>Accommodation Sanctuary</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-slate-900">
                    What style of stay do you prefer?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Determines starting points, morning departure hubs, and nightly returns.
                  </p>
                </div>

                <div className="flex flex-col gap-3 mt-2">
                  {accommodationOptions.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setAccommodationPref(acc.id)}
                      className={`p-5 rounded-2xl border text-left transition-all ${
                        accommodationPref === acc.id
                          ? "bg-gradient-to-r from-sky-50 to-pink-50 border-sky-400 shadow-pastel-glow"
                          : "bg-white/80 border-slate-200 hover:border-sky-300 shadow-sm"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-base font-bold text-slate-900">{acc.title}</span>
                        {accommodationPref === acc.id && <Check className="w-4 h-4 text-sky-600" />}
                      </div>
                      <p className="text-xs text-slate-500">{acc.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-200">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-800"
              >
                Cancel
              </Link>
            )}

            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!isStepValid}
                className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                  isStepValid
                    ? "text-white bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 hover:opacity-95 shadow-pastel-glow hover:scale-105"
                    : "text-slate-400 bg-slate-100 cursor-not-allowed border border-slate-200 opacity-60"
                }`}
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 hover:opacity-95 transition-all shadow-pastel-glow hover:scale-105"
              >
                <span>Generate Trip</span>
                <Sparkles className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Cinematic AI Generation Loading Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md w-full flex flex-col items-center gap-8">
            <div className="relative w-20 h-20 rounded-full border border-sky-300 bg-sky-50 flex items-center justify-center shadow-pastel-glow">
              <Compass className="w-10 h-10 text-sky-500 animate-spin-slow" />
            </div>

            <div>
              <span className="text-xs uppercase font-bold tracking-[0.3em] text-sky-600 block mb-2">
                Travel Compass Intelligence Engine
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase text-slate-900">
                Orchestrating Your Journey
              </h3>
            </div>

            {/* Milestones checklist */}
            <div className="w-full flex flex-col gap-3 text-left">
              {milestones.map((m, idx) => {
                const isPassed = generationMilestone > idx;
                const isCurrent = generationMilestone === idx;
                return (
                  <div
                    key={m}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs transition-all ${
                      isPassed
                        ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-medium"
                        : isCurrent
                        ? "bg-sky-50 border-sky-300 text-sky-800 font-medium shadow-sm"
                        : "bg-slate-50 border-slate-200 text-slate-400"
                    }`}
                  >
                    {isPassed ? (
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : isCurrent ? (
                      <Loader2 className="w-4 h-4 text-sky-500 animate-spin flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-300 flex-shrink-0" />
                    )}
                    <span>{m}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
