"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  Calendar,
  MapPin,
  ArrowRight,
  Plus,
  Trash2,
  DollarSign,
  Sparkles,
  Plane,
  Search,
  CheckCircle2,
  Globe2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { useToast } from "@/components/ui/Toast";
import { TripWithDetails } from "@/lib/db/trip-repository";
import { deleteTripAction } from "@/app/actions/trip-actions";

export default function TripsDashboardPage() {
  const { showToast } = useToast();
  const [trips, setTrips] = useState<TripWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    async function loadTrips() {
      try {
        const res = await fetch("/api/trips");
        if (res.ok) {
          const data = await res.json();
          if (data.trips) {
            setTrips(data.trips);
          }
        }
      } catch (err) {
        console.error("Failed to load trips:", err);
      } finally {
        setIsLoading(false);
      }
    }

    loadTrips();
  }, []);

  const handleDelete = async (e: React.MouseEvent, tripId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Delete this journey from your travel records?")) return;

    await deleteTripAction(tripId);
    setTrips((prev) => prev.filter((t) => t.id !== tripId));
    showToast("info", "Journey Deleted", "Trip removed from your travel vault.");
  };

  // Filtered trips
  const filteredTrips = useMemo(() => {
    if (!searchQuery.trim()) return trips;
    const q = searchQuery.toLowerCase();
    return trips.filter(
      (t) =>
        t.destination.toLowerCase().includes(q) ||
        t.travelStyle.toLowerCase().includes(q) ||
        t.interests.some((i) => i.toLowerCase().includes(q))
    );
  }, [trips, searchQuery]);

  // Overall Statistics
  const { totalDays, totalBudget, totalExperiences } = useMemo(() => {
    let days = 0;
    let budget = 0;
    let experiences = 0;

    trips.forEach((t) => {
      days += t.days.length;
      budget += Number(t.budget);
      t.days.forEach((d) => {
        experiences += d.activities.length;
      });
    });

    return { totalDays: days, totalBudget: budget, totalExperiences: experiences };
  }, [trips]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-pink-50/25 to-emerald-50/30 text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-20 px-6 sm:px-8 max-w-7xl mx-auto w-full flex-grow">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-600 mb-2 font-semibold">
              <Compass className="w-3.5 h-3.5" />
              <span>Personal Command Center</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold uppercase text-slate-900 tracking-tight">
              My Travel Vault
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              Your orchestrated journeys, archived departures, and AI-curated itineraries.
            </p>
          </div>

          <Link
            href="/trips/new"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-sky-400 via-pink-400 to-emerald-400 hover:from-sky-500 hover:to-emerald-500 transition-all shadow-[0_4px_20px_rgba(56,189,248,0.35)] self-start sm:self-auto hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Plan New Trip</span>
          </Link>
        </div>

        {/* Aggregate Metrics Ribbon */}
        {trips.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="rounded-2xl bg-white/80 backdrop-blur-xl p-5 border border-white/90 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-slate-500 uppercase font-semibold">Journeys Curated</span>
                <div className="text-2xl font-mono font-extrabold text-slate-900">
                  {trips.length} Destinations
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 backdrop-blur-xl p-5 border border-white/90 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-slate-500 uppercase font-semibold">Days of Exploration</span>
                <div className="text-2xl font-mono font-extrabold text-slate-900">
                  {totalDays} Days ({totalExperiences} Venues)
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 backdrop-blur-xl p-5 border border-white/90 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center text-pink-600">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-slate-500 uppercase font-semibold">Total Capital Managed</span>
                <div className="text-2xl font-mono font-extrabold text-slate-900">
                  ${totalBudget.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter Bar */}
        {trips.length > 0 && (
          <div className="relative mb-8 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by city, style, or interest..."
              className="w-full bg-white border border-slate-200 focus:border-sky-400 rounded-2xl pl-11 pr-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 shadow-sm"
            />
          </div>
        )}

        {/* Trips Grid */}
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center text-slate-500">
            <Compass className="w-10 h-10 text-sky-500 animate-spin-slow mb-4" />
            <span className="text-xs uppercase tracking-widest font-mono font-semibold">
              Loading Saved Journeys...
            </span>
          </div>
        ) : filteredTrips.length === 0 ? (
          <div className="rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 shadow-sm p-12 text-center max-w-lg mx-auto flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full border border-sky-300 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
              <Plane className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {trips.length === 0 ? "No Journeys Planned Yet" : "No Matching Journeys"}
              </h3>
              <p className="text-sm text-slate-600">
                {trips.length === 0
                  ? "Experience bespoke, AI-powered travel intelligence tailored to your passions."
                  : "Try adjusting your search filter keywords."}
              </p>
            </div>
            <Link
              href="/trips/new"
              className="px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-sky-400 via-pink-400 to-emerald-400 shadow-md"
            >
              Plan Your Journey →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrips.map((trip) => {
              const totalActivities = trip.days.reduce(
                (sum, d) => sum + d.activities.length,
                0
              );
              return (
                <Link
                  key={trip.id}
                  href={`/trips/${trip.id}`}
                  className="group relative rounded-3xl bg-white/85 backdrop-blur-xl p-6 flex flex-col justify-between border border-white/90 shadow-[0_10px_30px_-10px_rgba(186,230,253,0.3)] hover:shadow-[0_20px_40px_-10px_rgba(244,114,182,0.25)] hover:border-sky-300 transition-all duration-300 overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-[11px] font-mono font-bold uppercase tracking-wider border border-sky-200">
                        {trip.destination}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleDelete(e, trip.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-colors"
                        aria-label="Delete Trip"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
                      {trip.destination}
                    </h3>

                    <div className="flex flex-col gap-2 text-xs text-slate-600 font-mono mt-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-sky-500" />
                        <span>
                          {trip.days.length} Days • {trip.travelersCount} Traveler(s)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Budget: ${trip.budget.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                        <span>{totalActivities} Curated Experiences</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-600 group-hover:text-pink-600">
                    <span>Open Spatial Timeline</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
