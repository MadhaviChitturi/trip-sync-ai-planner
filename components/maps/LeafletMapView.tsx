"use client";

import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import {
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Compass,
} from "lucide-react";
import "leaflet/dist/leaflet.css";

interface ActivityMapItem {
  id: string;
  name: string;
  category: string;
  startTime: string;
  duration: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  isVerified: boolean;
  source: string;
}

interface LeafletMapViewProps {
  activities: ActivityMapItem[];
  selectedActivityId: string | null;
  onSelectActivity: (id: string) => void;
  destination: string;
}

const CITY_COORDINATES: Record<string, [number, number]> = {
  delhi: [28.6139, 77.209],
  newdelhi: [28.6139, 77.209],
  rome: [41.9028, 12.4964],
  paris: [48.8566, 2.3522],
  tokyo: [35.6762, 139.6503],
  kyoto: [35.0116, 135.7681],
  newyork: [40.7128, -74.006],
  nyc: [40.7128, -74.006],
  london: [51.5074, -0.1278],
  amalfi: [40.634, 14.6027],
  reykjavik: [64.1466, -21.9426],
  cairo: [30.0444, 31.2357],
  barcelona: [41.3879, 2.1699],
  sydney: [ -33.8688, 151.2093],
  dubai: [25.2048, 55.2708],
};

function getDestinationCenter(dest: string): { center: [number, number]; zoom: number } {
  const norm = dest.toLowerCase().replace(/[^a-z]/g, "");
  for (const [city, coords] of Object.entries(CITY_COORDINATES)) {
    if (norm.includes(city)) return { center: coords, zoom: 12 };
  }
  return { center: [20.0, 0.0], zoom: 2 };
}

export default function LeafletMapView({
  activities,
  selectedActivityId,
  onSelectActivity,
  destination,
}: LeafletMapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<{ [id: string]: any }>({});
  const polylineRef = useRef<any>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // Filter activities with valid coordinates (Rule 20)
  const validPins = useMemo(() => {
    return activities.filter(
      (a) =>
        a.latitude !== null &&
        a.longitude !== null &&
        !isNaN(a.latitude!) &&
        !isNaN(a.longitude!)
    );
  }, [activities]);

  const unverifiedCount = activities.length - validPins.length;

  // Initialize Leaflet Map
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;

      const L = (await import("leaflet")).default;

      if (!isMounted || !mapContainerRef.current) return;

      // Center around first valid pin, or destination city center, or neutral world view
      const destCoords = getDestinationCenter(destination);
      const defaultCenter: [number, number] =
        validPins.length > 0
          ? [validPins[0].latitude!, validPins[0].longitude!]
          : destCoords.center;
      const initialZoom = validPins.length > 0 ? 13 : destCoords.zoom;

      const map = L.map(mapContainerRef.current, {
        center: defaultCenter,
        zoom: initialZoom,
        zoomControl: false,
        attributionControl: false,
      });

      // CartoDB Voyager OpenStreetMap Tiles (Curated Pastel Travel Basemap)
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          subdomains: "abcd",
          maxZoom: 19,
        }
      ).addTo(map);

      // Custom minimal attribution
      L.control
        .attribution({
          position: "bottomright",
          prefix: false,
        })
        .addAttribution(
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" style="color: #64748b;">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" style="color: #64748b;">CARTO</a>'
        )
        .addTo(map);

      mapInstanceRef.current = map;
      setIsMapReady(true);
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [destination]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update Markers & Polyline when activities change
  useEffect(() => {
    if (!isMapReady || !mapInstanceRef.current) return;

    const map = mapInstanceRef.current;

    async function updateLayers() {
      const L = (await import("leaflet")).default;

      // Clear existing markers
      Object.values(markersRef.current).forEach((marker) => marker.remove());
      markersRef.current = {};

      // Remove existing polyline
      if (polylineRef.current) {
        polylineRef.current.remove();
        polylineRef.current = null;
      }

      if (validPins.length === 0) return;

      const latLngs: [number, number][] = [];

      validPins.forEach((activity, index) => {
        const lat = activity.latitude!;
        const lng = activity.longitude!;
        latLngs.push([lat, lng]);

        const isSelected = activity.id === selectedActivityId;

        // Custom HTML Marker Icon with Light Pastel styling
        const iconHtml = `
          <div class="relative group cursor-pointer">
            <div class="w-8 h-8 rounded-full border-2 ${
              isSelected
                ? "border-sky-500 bg-gradient-to-r from-sky-500 to-pink-500 text-white scale-125 shadow-pastel-glow ring-4 ring-sky-300/40"
                : "border-sky-400 bg-white text-sky-600 shadow-md hover:scale-110 hover:border-pink-400"
            } flex items-center justify-center font-mono font-extrabold text-xs transition-transform duration-300">
              ${index + 1}
            </div>
            ${
              isSelected
                ? '<div class="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full animate-ping"></div>'
                : ""
            }
          </div>
        `;

        const customIcon = L.divIcon({
          html: iconHtml,
          className: "custom-leaflet-pin",
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -18],
        });

        const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

        // Custom Light Pastel Glass Popup
        const popupContent = `
          <div style="
            background: rgba(255, 255, 255, 0.97);
            border: 1px solid rgba(56, 189, 248, 0.4);
            border-radius: 12px;
            padding: 12px 14px;
            color: #0f172a;
            font-family: inherit;
            min-width: 220px;
            box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12), 0 0 15px rgba(56, 189, 248, 0.2);
          ">
            <div style="font-size: 10px; font-family: monospace; color: #0284c7; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px;">
              STOP ${index + 1} • ${activity.startTime}
            </div>
            <div style="font-size: 13px; font-weight: 700; line-height: 1.3; color: #0f172a; margin-bottom: 4px;">
              ${activity.name}
            </div>
            <div style="font-size: 11px; color: #64748b; margin-bottom: 8px;">
              ${activity.category}
            </div>
            ${
              activity.address
                ? `<div style="font-size: 10px; color: #475569; border-top: 1px solid rgba(0,0,0,0.06); padding-top: 6px;">
                    📍 ${activity.address}
                  </div>`
                : ""
            }
          </div>
        `;

        marker.bindPopup(popupContent, {
          closeButton: false,
          className: "custom-light-popup",
        });

        marker.on("click", () => {
          onSelectActivity(activity.id);
        });

        markersRef.current[activity.id] = marker;
      });

      // Render sky blue dashed route polyline
      if (latLngs.length > 1) {
        polylineRef.current = L.polyline(latLngs, {
          color: "#0284C7",
          weight: 3.5,
          opacity: 0.85,
          dashArray: "8, 10",
          lineCap: "round",
          lineJoin: "round",
        }).addTo(map);
      }

      // Auto-fit bounds
      const bounds = L.latLngBounds(latLngs);
      map.fitBounds(bounds, {
        padding: [50, 50],
        maxZoom: 15,
        animate: true,
      });
    }

    updateLayers();

    return () => {
      Object.values(markersRef.current).forEach((marker) => marker.remove());
      markersRef.current = {};
      if (polylineRef.current) {
        polylineRef.current.remove();
        polylineRef.current = null;
      }
    };
  }, [validPins, selectedActivityId, isMapReady, onSelectActivity]);

  // Fly to selected activity when changed externally
  useEffect(() => {
    if (!isMapReady || !mapInstanceRef.current || !selectedActivityId) return;

    const selectedActivity = validPins.find((a) => a.id === selectedActivityId);
    if (selectedActivity && selectedActivity.latitude && selectedActivity.longitude) {
      mapInstanceRef.current.flyTo(
        [selectedActivity.latitude, selectedActivity.longitude],
        15,
        { duration: 1 }
      );

      const marker = markersRef.current[selectedActivityId];
      if (marker) {
        marker.openPopup();
      }
    }
  }, [selectedActivityId, validPins, isMapReady]);

  // Reset bounds handler
  const handleResetBounds = useCallback(async () => {
    if (!mapInstanceRef.current || validPins.length === 0) return;
    const L = (await import("leaflet")).default;
    const latLngs = validPins.map(
      (p) => [p.latitude!, p.longitude!] as [number, number]
    );
    const bounds = L.latLngBounds(latLngs);
    mapInstanceRef.current.fitBounds(bounds, {
      padding: [50, 50],
      maxZoom: 15,
      animate: true,
    });
  }, [validPins]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomOut();
  };

  return (
    <div className="relative w-full h-full min-h-[440px] rounded-3xl overflow-hidden luxury-glass border border-slate-200/80 shadow-pastel-glow flex flex-col bg-sky-50/40">
      {/* Top Header Overlay */}
      <div className="absolute top-4 left-4 right-4 z-[400] flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-xs font-mono text-slate-800 flex items-center gap-2 shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="uppercase tracking-wider font-semibold">OpenStreetMap Live</span>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-xs text-sky-600 font-mono flex items-center gap-1.5 shadow-md">
            <Compass className="w-3.5 h-3.5" />
            <span>{validPins.length} Waypoints</span>
          </div>
        </div>

        {/* Rule 20 Unverified Badge */}
        {unverifiedCount > 0 && (
          <div className="pointer-events-auto px-3 py-1.5 rounded-full bg-pink-50 border border-pink-200 backdrop-blur-md text-pink-700 text-xs font-mono flex items-center gap-1.5 shadow-md">
            <AlertCircle className="w-3.5 h-3.5 text-pink-500" />
            <span>{unverifiedCount} Unverified (Rule 20)</span>
          </div>
        )}
      </div>

      {/* Leaflet Map DOM Node */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[440px] flex-grow" />

      {/* Floating Map Controls */}
      <div className="absolute bottom-5 right-5 z-[400] flex flex-col gap-2">
        <button
          onClick={handleZoomIn}
          title="Zoom In"
          className="w-9 h-9 rounded-xl bg-white/90 border border-slate-200 text-slate-700 hover:text-sky-600 hover:border-sky-300 flex items-center justify-center transition-colors shadow-md backdrop-blur-md"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          title="Zoom Out"
          className="w-9 h-9 rounded-xl bg-white/90 border border-slate-200 text-slate-700 hover:text-sky-600 hover:border-sky-300 flex items-center justify-center transition-colors shadow-md backdrop-blur-md"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleResetBounds}
          title="Reset Center & Fit Route"
          className="w-9 h-9 rounded-xl bg-white/90 border border-slate-200 text-slate-700 hover:text-sky-600 hover:border-sky-300 flex items-center justify-center transition-colors shadow-md backdrop-blur-md"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Route Summary Bar */}
      <div className="absolute bottom-4 left-4 z-[400] pointer-events-none">
        <div className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[11px] font-mono text-slate-600 flex items-center gap-2 pointer-events-auto shadow-md">
          <Navigation className="w-3 h-3 text-sky-500" />
          <span>Vector Route: {destination}</span>
        </div>
      </div>
    </div>
  );
}
