"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const LeafletMapView = dynamic(() => import("./LeafletMapView"), {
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

export default LeafletMapView;
