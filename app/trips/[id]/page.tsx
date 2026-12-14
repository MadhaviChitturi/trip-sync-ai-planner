"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Compass,
  Calendar,
  DollarSign,
  MapPin,
  Clock,
  Navigation,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  MessageSquare,
  Send,
  Trash2,
  Share2,
  ArrowLeft,
  Loader2,
  Download,
  Printer,
  ChevronRight,
  Info,
  Utensils,
  Camera,
  Layers,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import dynamic from "next/dynamic";
import { useToast } from "@/components/ui/Toast";

const LeafletMapView = dynamic(() => import("@/components/maps/LeafletMapView"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[440px] rounded-3xl luxury-glass border border-slate-200 flex flex-col items-center justify-center text-slate-500 gap-3 bg-white/80">
      <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
      <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
        Calibrating OpenStreetMap Telemetry...
      </p>
    </div>
  ),
});
import { modifyTripAction, deleteTripAction } from "@/app/actions/trip-actions";
import { TripWithDetails } from "@/lib/db/trip-repository";

export default function TripDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const tripId = params.id as string;

  const [trip, setTrip] = useState<TripWithDetails | null>(null);
  const [activeDayNumber, setActiveDayNumber] = useState<number>(1);
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [chatPrompt, setChatPrompt] = useState<string>("");
  const [isModifying, setIsModifying] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<
    { sender: "user" | "ai"; text: string; time: string }[]
  >([
    {
      sender: "ai",
      text: "Welcome to your bespoke itinerary! You can adapt your journey anytime. Try: 'Make Day 2 cheaper', 'Add an outdoor sunset walk', or 'Replace dinner with an artisan sushi tasting'.",
      time: "Just now",
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Fetch trip data
  useEffect(() => {
    async function loadTrip() {
      try {
        const res = await fetch(`/api/trips/${tripId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.trip) {
            setTrip(data.trip);
            if (data.trip.days?.[0]?.activities?.[0]) {
              setSelectedActivityId(data.trip.days[0].activities[0].id);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load trip:", err);
      } finally {
        setIsLoading(false);
      }
    }

    if (tripId) {
      loadTrip();
    }
  }, [tripId]);

  // Handle chat modification
  const handleModifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatPrompt.trim() || isModifying || !trip) return;

    const userText = chatPrompt;
    setChatPrompt("");
    setChatMessages((prev) => [
      ...prev,
      { sender: "user", text: userText, time: "Just now" },
    ]);
    setIsModifying(true);

    try {
      const result = await modifyTripAction(trip.id, userText);
      if (result.success) {
        // Reload trip data
        const res = await fetch(`/api/trips/${trip.id}`);
        if (res.ok) {
          const data = await res.json();
          setTrip(data.trip);
        }
        setChatMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: `Itinerary updated to reflect: "${userText}". All waypoints, transit buffers, and budget categories re-calculated.`,
            time: "Just now",
          },
        ]);
        showToast("success", "Itinerary Updated", `Changes applied for: "${userText}"`);
      } else {
        setChatMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: result.error || "Could not apply modification. Please rephrase your request.",
            time: "Just now",
          },
        ]);
        showToast("error", "Update Failed", result.error || "Could not apply changes.");
      }
    } catch {
      setChatMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Error connecting to modification engine.", time: "Just now" },
      ]);
      showToast("error", "Connection Error", "Failed to connect to AI engine.");
    } finally {
      setIsModifying(false);
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      showToast("info", "Link Copied", "Private itinerary link copied to clipboard.");
    }
  };

  const handleExportJSON = () => {
    if (!trip) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(trip, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${trip.destination.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_itinerary.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("success", "Itinerary Exported", "Downloaded JSON dossier.");
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you wish to delete this journey from your archives?")) return;
    setIsDeleting(true);
    await deleteTripAction(tripId);
    showToast("info", "Trip Deleted", "Journey removed from your travel vault.");
    router.push("/trips");
  };

  // Active day and activities
  const activeDay = useMemo(() => {
    if (!trip || !trip.days || trip.days.length === 0) return null;
    return trip.days.find((d) => d.dayNumber === activeDayNumber) || trip.days[0];
  }, [trip, activeDayNumber]);

  // Financial metrics
  const { totalPlannedCost, categoryCosts, remainingBudget, budgetRatio } = useMemo(() => {
    if (!trip) return { totalPlannedCost: 0, categoryCosts: {}, remainingBudget: 0, budgetRatio: 0 };

    let total = 0;
    const categories: Record<string, number> = {
      Dining: 0,
      Sightseeing: 0,
      Transit: 0,
      Heritage: 0,
      Other: 0,
    };

    trip.days.forEach((day) => {
      day.activities.forEach((act) => {
        const cost = Number(act.estimatedCost || 0);
        total += cost;
        const cat = act.category.toLowerCase();
        if (cat.includes("food") || cat.includes("dining") || cat.includes("culinary")) {
          categories.Dining += cost;
        } else if (cat.includes("transit") || cat.includes("train") || cat.includes("flight")) {
          categories.Transit += cost;
        } else if (cat.includes("heritage") || cat.includes("culture") || cat.includes("shrine")) {
          categories.Heritage += cost;
        } else if (cat.includes("sightseeing") || cat.includes("landmark") || cat.includes("art")) {
          categories.Sightseeing += cost;
        } else {
          categories.Other += cost;
        }
      });
    });

    const remaining = Math.max(0, trip.budget - total);
    const ratio = Math.min(100, Math.round((total / trip.budget) * 100));

    return { totalPlannedCost: total, categoryCosts: categories, remainingBudget: remaining, budgetRatio: ratio };
  }, [trip]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Compass className="w-12 h-12 text-sky-500 animate-spin-slow" />
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-slate-600">
            Retrieving Spatial Journey...
          </span>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-12 h-12 text-pink-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Trip Not Found</h2>
        <p className="text-sm text-slate-600 mb-6">
          The requested journey may have been deleted or archived.
        </p>
        <Link
          href="/trips"
          className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-pink-500 text-white font-bold text-xs uppercase tracking-wider shadow-pastel-glow"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-24 pb-20 px-4 sm:px-8 max-w-7xl mx-auto w-full flex-grow">
        {/* Top Breadcrumb & Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-600 hover:text-sky-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Trips</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 border border-slate-200 hover:border-sky-300 text-xs font-medium text-slate-700 hover:text-slate-900 shadow-sm transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            <button
              type="button"
              onClick={handleExportJSON}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 border border-slate-200 hover:border-sky-300 text-xs font-medium text-slate-700 hover:text-slate-900 shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 border border-slate-200 hover:border-sky-300 text-xs font-medium text-slate-700 hover:text-slate-900 shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Dossier</span>
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-pink-50 border border-pink-200 hover:bg-pink-100 text-xs font-medium text-pink-600 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Hero Destination Header */}
        <div className="rounded-3xl luxury-glass border border-slate-200/80 p-6 sm:p-10 mb-8 shadow-pastel-glow bg-white/85 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-600 text-xs font-mono font-bold uppercase tracking-wider border border-sky-200">
                  {trip.destination}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {trip.days.length} Days • {trip.travelersCount} Traveler(s)
                </span>
                <span className="text-xs font-mono text-slate-500">
                  Pacing: {trip.travelStyle}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-slate-900 tracking-tight">
                {trip.destination}
              </h1>
              <p className="text-sm text-slate-600 mt-2 max-w-xl">
                Stay Sanctuary: {trip.accommodationPref} • Interests: {trip.interests.join(", ")}
              </p>
            </div>

            {/* Live Budget Tracking Meter */}
            <div className="p-5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm flex flex-col gap-3 min-w-[280px]">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase font-mono text-slate-500">Planned Spend</span>
                <span className="font-mono font-bold text-sky-600">
                  ₹{totalPlannedCost.toLocaleString('en-IN')} / ₹{trip.budget.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    budgetRatio > 90
                      ? "bg-pink-500"
                      : "bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500"
                  }`}
                  style={{ width: `${budgetRatio}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Remaining Buffer:</span>
                <span className="text-emerald-600 font-bold">
                  ₹{remainingBudget.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Category Financial Breakdown */}
          <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
              <span className="text-slate-500 block mb-1">Dining & Gastronomy</span>
              <span className="text-sky-700 font-bold">₹{categoryCosts.Dining?.toLocaleString('en-IN')}</span>
            </div>
            <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
              <span className="text-slate-500 block mb-1">Sightseeing & Entry</span>
              <span className="text-sky-700 font-bold">₹{categoryCosts.Sightseeing?.toLocaleString('en-IN')}</span>
            </div>
            <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
              <span className="text-slate-500 block mb-1">Transit Corridors</span>
              <span className="text-sky-700 font-bold">₹{categoryCosts.Transit?.toLocaleString('en-IN')}</span>
            </div>
            <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
              <span className="text-slate-500 block mb-1">Heritage & Culture</span>
              <span className="text-sky-700 font-bold">₹{categoryCosts.Heritage?.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {trip.days.map((day) => (
            <button
              key={day.dayNumber}
              type="button"
              onClick={() => {
                setActiveDayNumber(day.dayNumber);
                if (day.activities.length > 0) {
                  setSelectedActivityId(day.activities[0].id);
                }
              }}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all ${
                activeDayNumber === day.dayNumber
                  ? "bg-gradient-to-r from-sky-500 to-pink-500 text-white font-bold shadow-pastel-glow scale-105"
                  : "bg-white/80 text-slate-700 hover:text-slate-900 border border-slate-200 shadow-sm hover:border-sky-300"
              }`}
            >
              Day {day.dayNumber < 10 ? `0${day.dayNumber}` : day.dayNumber}
            </button>
          ))}
        </div>

        {/* Two-Column Layout: Timeline (Left) & Map + AI Chat (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: Day Activities Timeline (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="p-4 rounded-2xl bg-white/80 border border-slate-200 shadow-sm flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-sky-700 font-semibold">
                {activeDay?.notes || `Day ${activeDayNumber} Sequence`}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {activeDay?.activities?.length || 0} Curated Venues
              </span>
            </div>

            {activeDay?.activities?.map((activity) => {
              const isSelected = selectedActivityId === activity.id;
              return (
                <div
                  key={activity.id}
                  onClick={() => setSelectedActivityId(activity.id)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-sky-400 shadow-pastel-glow ring-2 ring-sky-200/50"
                      : "bg-white/85 border-slate-200/80 hover:border-sky-300 shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-md border border-sky-200">
                        {activity.startTime}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {activity.duration}
                      </span>

                      {/* Source badge per master prompt */}
                      {activity.source === "Verified Place" ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <ShieldCheck className="w-3 h-3" />
                          Verified Place
                        </span>
                      ) : activity.source === "Address Unverified" ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                          <AlertCircle className="w-3 h-3" />
                          Address Unverified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                          <Sparkles className="w-3 h-3" />
                          AI Suggested
                        </span>
                      )}
                    </div>

                    <div className="text-sm font-mono font-bold text-slate-900">
                      ₹{Number(activity.estimatedCost).toLocaleString('en-IN')}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {activity.name}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {activity.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 font-mono pt-3 border-t border-slate-100 gap-2">
                    <span className="flex items-center gap-1 text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-sky-500" />
                      {activity.address || "Central Destination Quarter"}
                    </span>
                    {activity.travelTimeFromPrevious && (
                      <span className="text-slate-500">
                        Transit: {activity.travelTimeFromPrevious}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Recommendations Drawer */}
            {trip.recommendations && trip.recommendations.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-sky-500" />
                  <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-700">
                    Additional AI Recommendations
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {trip.recommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-4 rounded-2xl bg-white/85 border border-slate-200 shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-mono text-sky-600 uppercase font-bold block mb-1">
                          {rec.category}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">{rec.name}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{rec.reason}</p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
                        <span>Est. Cost</span>
                        <span className="text-sky-600 font-bold">₹{Number(rec.estimatedCost).toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Spatial Map Preview & Chat Modification (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Leaflet & OpenStreetMap Spatial Intelligence View */}
            <LeafletMapView
              activities={activeDay?.activities || []}
              selectedActivityId={selectedActivityId}
              onSelectActivity={(id) => setSelectedActivityId(id)}
              destination={trip.destination}
            />

            {/* Natural Language Trip Modification Chat */}
            <div className="rounded-3xl luxury-glass border border-slate-200/80 p-6 flex flex-col h-[480px] bg-white/85 shadow-pastel-glow">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-200 mb-4">
                <MessageSquare className="w-4 h-4 text-sky-500" />
                <span className="text-xs uppercase tracking-widest font-mono font-bold text-slate-700">
                  Trip Modification Chat
                </span>
              </div>

              {/* Chat Message Stream */}
              <div className="flex-grow overflow-y-auto flex flex-col gap-3 pr-2 scrollbar-none">
                {chatMessages.map((msg, mIdx) => (
                  <div
                    key={mIdx}
                    className={`flex flex-col max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "self-end bg-gradient-to-r from-sky-500 to-pink-500 text-white font-medium shadow-sm"
                        : "self-start bg-white border border-slate-200 text-slate-700 shadow-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`text-[9px] mt-1.5 ${
                        msg.sender === "user" ? "text-white/80" : "text-slate-400"
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                ))}

                {isModifying && (
                  <div className="self-start flex items-center gap-2 bg-sky-50 border border-sky-200 px-4 py-3 rounded-2xl text-xs text-sky-700">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Recalibrating itinerary with AI...</span>
                  </div>
                )}
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleModifySubmit} className="pt-4 border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  value={chatPrompt}
                  onChange={(e) => setChatPrompt(e.target.value)}
                  placeholder="e.g. 'Make Day 2 under ₹5,000' or 'Add an outdoor walk'..."
                  disabled={isModifying}
                  maxLength={500}
                  className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none shadow-sm"
                />
                <button
                  type="submit"
                  disabled={isModifying || !chatPrompt.trim()}
                  className="p-3 rounded-xl bg-gradient-to-r from-sky-500 to-pink-500 hover:opacity-95 disabled:opacity-50 text-white transition-opacity shadow-sm"
                  aria-label="Send Modification"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
