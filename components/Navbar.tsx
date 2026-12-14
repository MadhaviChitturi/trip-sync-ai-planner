"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, ArrowRight, User, LogOut, Compass, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "The Story", href: "/#story" },
    { label: "Pillars", href: "/#features" },
    { label: "Itinerary", href: "/#itinerary" },
    { label: "Cartography", href: "/#map" },
    { label: "Personas", href: "/#personalized" },
    { label: "My Journeys", href: "/trips" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-sky-100/90 shadow-[0_8px_30px_-10px_rgba(186,230,253,0.35)] py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg p-1 -m-1"
          aria-label="Travel Compass Home"
        >
          {/* Stylized Compass & Journey Emblem */}
          <div className="relative w-10 h-10 rounded-full border border-sky-300/60 bg-gradient-to-br from-sky-100 via-pink-50 to-emerald-50 p-1 flex items-center justify-center transition-transform duration-500 group-hover:scale-105 group-hover:border-sky-400 shadow-[0_0_15px_-3px_rgba(56,189,248,0.25)]">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-sky-600 transition-transform duration-700 group-hover:rotate-45"
            >
              <circle
                cx="24"
                cy="24"
                r="22"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                className="opacity-60"
              />
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="currentColor"
                strokeWidth="1.2"
                className="opacity-40"
              />
              <path
                d="M24 8L28 22L38 24L28 26L24 40L20 26L10 24L20 22L24 8Z"
                fill="currentColor"
                className="opacity-90"
              />
              <circle cx="24" cy="24" r="2.5" fill="#E0F2FE" />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="font-extrabold tracking-[0.2em] text-sm sm:text-base text-slate-900 uppercase transition-colors group-hover:text-sky-600">
              Travel Compass
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-sky-600 font-semibold -mt-0.5">
              AI Travel Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium tracking-wide text-slate-700 hover:text-sky-600 transition-colors duration-200 relative group py-1"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 via-pink-400 to-emerald-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right Action Cluster: User Session + CTA */}
        <div className="flex items-center gap-3.5">
          {/* User Status / Account */}
          {status === "authenticated" && session?.user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-sky-200 text-slate-700 hover:border-sky-400 text-xs shadow-sm transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-sky-400 to-pink-400 text-white font-bold flex items-center justify-center text-[11px]">
                  {session.user.name?.[0]?.toUpperCase() || "V"}
                </div>
                <span className="max-w-[100px] truncate font-medium">
                  {session.user.name || "Voyager"}
                </span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white/95 backdrop-blur-2xl border border-sky-100 shadow-xl p-2 z-50 animate-fadeIn">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">{session.user.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{session.user.email}</p>
                  </div>
                  <Link
                    href="/trips"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:text-sky-600 rounded-lg hover:bg-sky-50 transition-colors"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>My Journeys</span>
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:text-sky-600 rounded-lg hover:bg-sky-50 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Preferences</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-500 hover:bg-rose-50 rounded-lg transition-colors text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-700 hover:text-sky-600 transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          )}

          {/* Primary CTA */}
          <Link
            href="/trips/new"
            className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-sky-500 via-pink-400 to-emerald-400 hover:from-sky-400 hover:to-emerald-300 transition-all duration-300 shadow-[0_4px_20px_rgba(56,189,248,0.35)] hover:shadow-[0_6px_28px_rgba(244,114,182,0.4)] hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span>Plan My Trip</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-400"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-2xl border-b border-sky-100 px-6 py-6 transition-all animate-fadeIn">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-800 hover:text-sky-600 py-2 border-b border-slate-100"
              >
                {link.label}
              </Link>
            ))}

            {status === "authenticated" && session?.user ? (
              <div className="pt-2 flex flex-col gap-2">
                <div className="text-xs text-sky-600 font-mono">
                  Voyager: {session.user.name || session.user.email}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="text-xs text-rose-500 text-left py-1"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-sky-600 py-2 border-b border-slate-100"
              >
                Sign In / Guest Access
              </Link>
            )}

            <div className="pt-2">
              <Link
                href="/trips/new"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-sky-400 via-pink-400 to-emerald-400 shadow-md"
              >
                <span>Plan My Trip</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
