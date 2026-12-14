import prisma from "@/lib/prisma";
import { GeneratedItinerary } from "@/lib/validations/trip-schema";
import fs from "fs";
import path from "path";

export interface TripWithDetails {
  id: string;
  userId: string | null;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  travelersCount: number;
  travelStyle: string;
  interests: string[];
  dietaryPrefs: string[];
  accommodationPref: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  days: {
    id: string;
    tripId: string;
    date: string;
    dayNumber: number;
    notes: string | null;
    activities: {
      id: string;
      tripDayId: string;
      name: string;
      category: string;
      description: string;
      startTime: string;
      duration: string;
      estimatedCost: number;
      travelTimeFromPrevious: string | null;
      address: string | null;
      latitude: number | null;
      longitude: number | null;
      placeId: string | null;
      isVerified: boolean;
      source: string;
    }[];
  }[];
  recommendations: {
    id: string;
    tripId: string;
    name: string;
    category: string;
    reason: string;
    estimatedCost: number;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
    placeId: string | null;
    isVerified: boolean;
  }[];
}

// In-memory / file-based fallback store when PostgreSQL DATABASE_URL is not yet provisioned
const STORAGE_DIR = path.join(process.cwd(), ".storage");
const STORAGE_FILE = path.join(STORAGE_DIR, "trips.json");

let isPrismaAvailable: boolean | null = null;

export async function canUsePrisma(): Promise<boolean> {
  if (!process.env.DATABASE_URL || !process.env.DATABASE_URL.startsWith("postgres")) {
    return false;
  }
  if (isPrismaAvailable !== null) {
    return isPrismaAvailable;
  }
  try {
    // Quick probe
    await prisma.$queryRaw`SELECT 1`;
    isPrismaAvailable = true;
    return true;
  } catch {
    isPrismaAvailable = false;
    return false;
  }
}

function getLocalTrips(): TripWithDetails[] {
  try {
    if (!fs.existsSync(STORAGE_DIR)) {
      fs.mkdirSync(STORAGE_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORAGE_FILE)) {
      return [];
    }
    const data = fs.readFileSync(STORAGE_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.warn("Could not read local trips storage:", err);
    return [];
  }
}

function saveLocalTrips(trips: TripWithDetails[]): void {
  try {
    if (!fs.existsSync(STORAGE_DIR)) {
      fs.mkdirSync(STORAGE_DIR, { recursive: true });
    }
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(trips, null, 2), "utf-8");
  } catch (err) {
    console.warn("Could not save to local trips storage:", err);
  }
}

export const tripRepository = {
  async createTrip(
    params: {
      destination: string;
      startDate: string;
      endDate: string;
      budget: number;
      travelersCount: number;
      travelStyle: string;
      interests: string[];
      dietaryPrefs: string[];
      accommodationPref: string;
      userId?: string;
    },
    itinerary: GeneratedItinerary
  ): Promise<TripWithDetails> {
    const tripId = `trip_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const newTrip: TripWithDetails = {
      id: tripId,
      userId: params.userId || null,
      destination: params.destination,
      startDate: params.startDate,
      endDate: params.endDate,
      budget: params.budget,
      travelersCount: params.travelersCount,
      travelStyle: params.travelStyle,
      interests: params.interests,
      dietaryPrefs: params.dietaryPrefs,
      accommodationPref: params.accommodationPref,
      status: "active",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      days: itinerary.days.map((d, dIdx) => {
        const dayId = `day_${tripId}_${d.dayNumber}`;
        return {
          id: dayId,
          tripId,
          date: d.date,
          dayNumber: d.dayNumber,
          notes: d.notes || d.theme || null,
          activities: d.activities.map((a, aIdx) => ({
            id: `act_${dayId}_${aIdx + 1}`,
            tripDayId: dayId,
            name: a.name,
            category: a.category,
            description: a.description,
            startTime: a.startTime,
            duration: a.duration,
            estimatedCost: Number(a.estimatedCost || 0),
            travelTimeFromPrevious: a.travelTimeFromPrevious || null,
            address: a.address || null,
            latitude: a.latitude ?? null,
            longitude: a.longitude ?? null,
            placeId: a.placeId || null,
            isVerified: a.isVerified ?? (a.source === "Verified Place"),
            source: a.source || "AI Suggested",
          })),
        };
      }),
      recommendations: (itinerary.recommendations || []).map((r, rIdx) => ({
        id: `rec_${tripId}_${rIdx + 1}`,
        tripId,
        name: r.name,
        category: r.category,
        reason: r.reason,
        estimatedCost: Number(r.estimatedCost || 0),
        address: r.address || null,
        latitude: r.latitude ?? null,
        longitude: r.longitude ?? null,
        placeId: r.placeId || null,
        isVerified: r.isVerified ?? false,
      })),
    };

    // If PostgreSQL DATABASE_URL is available and reachable, persist via Prisma
    if (await canUsePrisma()) {
      try {
        const created = await prisma.trip.create({
          data: {
            destination: newTrip.destination,
            startDate: new Date(newTrip.startDate),
            endDate: new Date(newTrip.endDate),
            budget: newTrip.budget,
            travelersCount: newTrip.travelersCount,
            travelStyle: newTrip.travelStyle,
            interests: newTrip.interests,
            dietaryPrefs: newTrip.dietaryPrefs,
            accommodationPref: newTrip.accommodationPref,
            days: {
              create: newTrip.days.map((day) => ({
                dayNumber: day.dayNumber,
                date: new Date(day.date),
                notes: day.notes,
                activities: {
                  create: day.activities.map((act) => ({
                    name: act.name,
                    category: act.category,
                    description: act.description,
                    startTime: act.startTime,
                    duration: act.duration,
                    estimatedCost: act.estimatedCost,
                    travelTimeFromPrevious: act.travelTimeFromPrevious,
                    address: act.address,
                    latitude: act.latitude,
                    longitude: act.longitude,
                    placeId: act.placeId,
                    isVerified: act.isVerified,
                    source: act.source,
                  })),
                },
              })),
            },
            recommendations: {
              create: newTrip.recommendations.map((rec) => ({
                name: rec.name,
                category: rec.category,
                reason: rec.reason,
                estimatedCost: rec.estimatedCost,
                address: rec.address,
                latitude: rec.latitude,
                longitude: rec.longitude,
                placeId: rec.placeId,
                isVerified: rec.isVerified,
              })),
            },
          },
          include: {
            days: {
              include: { activities: true },
              orderBy: { dayNumber: "asc" },
            },
            recommendations: true,
          },
        });

        return {
          ...newTrip,
          id: created.id,
        };
      } catch (dbErr) {
        console.warn("Prisma write failed, using local storage fallback:", dbErr);
      }
    }

    // Local storage fallback
    const current = getLocalTrips();
    current.unshift(newTrip);
    saveLocalTrips(current);
    return newTrip;
  },

  async getTripById(id: string): Promise<TripWithDetails | null> {
    if (await canUsePrisma()) {
      try {
        const trip = await prisma.trip.findUnique({
          where: { id },
          include: {
            days: {
              include: {
                activities: {
                  orderBy: { startTime: "asc" },
                },
              },
              orderBy: { dayNumber: "asc" },
            },
            recommendations: true,
          },
        });

        if (trip) {
          return {
            id: trip.id,
            userId: trip.userId,
            destination: trip.destination,
            startDate: trip.startDate.toISOString(),
            endDate: trip.endDate.toISOString(),
            budget: Number(trip.budget),
            travelersCount: trip.travelersCount,
            travelStyle: trip.travelStyle,
            interests: trip.interests,
            dietaryPrefs: trip.dietaryPrefs,
            accommodationPref: trip.accommodationPref,
            status: trip.status,
            createdAt: trip.createdAt.toISOString(),
            updatedAt: trip.updatedAt.toISOString(),
            days: trip.days.map((d) => ({
              id: d.id,
              tripId: d.tripId,
              date: d.date.toISOString(),
              dayNumber: d.dayNumber,
              notes: d.notes,
              activities: d.activities.map((a) => ({
                id: a.id,
                tripDayId: a.tripDayId,
                name: a.name,
                category: a.category,
                description: a.description,
                startTime: a.startTime,
                duration: a.duration,
                estimatedCost: Number(a.estimatedCost),
                travelTimeFromPrevious: a.travelTimeFromPrevious,
                address: a.address,
                latitude: a.latitude,
                longitude: a.longitude,
                placeId: a.placeId,
                isVerified: a.isVerified,
                source: a.source,
              })),
            })),
            recommendations: trip.recommendations.map((r) => ({
              id: r.id,
              tripId: r.tripId,
              name: r.name,
              category: r.category,
              reason: r.reason,
              estimatedCost: Number(r.estimatedCost),
              address: r.address,
              latitude: r.latitude,
              longitude: r.longitude,
              placeId: r.placeId,
              isVerified: r.isVerified,
            })),
          };
        }
      } catch (err) {
        console.warn("Prisma getTripById failed, checking local storage:", err);
      }
    }

    const localTrips = getLocalTrips();
    return localTrips.find((t) => t.id === id) || null;
  },

  async listTrips(userId?: string): Promise<TripWithDetails[]> {
    if (await canUsePrisma()) {
      try {
        const trips = await prisma.trip.findMany({
          where: userId ? { userId } : {},
          include: {
            days: {
              include: { activities: true },
              orderBy: { dayNumber: "asc" },
            },
            recommendations: true,
          },
          orderBy: { createdAt: "desc" },
        });

        if (trips && trips.length > 0) {
          return trips.map((t) => ({
            id: t.id,
            userId: t.userId,
            destination: t.destination,
            startDate: t.startDate.toISOString(),
            endDate: t.endDate.toISOString(),
            budget: Number(t.budget),
            travelersCount: t.travelersCount,
            travelStyle: t.travelStyle,
            interests: t.interests,
            dietaryPrefs: t.dietaryPrefs,
            accommodationPref: t.accommodationPref,
            status: t.status,
            createdAt: t.createdAt.toISOString(),
            updatedAt: t.updatedAt.toISOString(),
            days: t.days.map((d) => ({
              id: d.id,
              tripId: d.tripId,
              date: d.date.toISOString(),
              dayNumber: d.dayNumber,
              notes: d.notes,
              activities: d.activities.map((a) => ({
                id: a.id,
                tripDayId: a.tripDayId,
                name: a.name,
                category: a.category,
                description: a.description,
                startTime: a.startTime,
                duration: a.duration,
                estimatedCost: Number(a.estimatedCost),
                travelTimeFromPrevious: a.travelTimeFromPrevious,
                address: a.address,
                latitude: a.latitude,
                longitude: a.longitude,
                placeId: a.placeId,
                isVerified: a.isVerified,
                source: a.source,
              })),
            })),
            recommendations: t.recommendations.map((r) => ({
              id: r.id,
              tripId: r.tripId,
              name: r.name,
              category: r.category,
              reason: r.reason,
              estimatedCost: Number(r.estimatedCost),
              address: r.address,
              latitude: r.latitude,
              longitude: r.longitude,
              placeId: r.placeId,
              isVerified: r.isVerified,
            })),
          }));
        }
      } catch (err) {
        console.warn("Prisma listTrips failed, using local store:", err);
      }
    }

    return getLocalTrips();
  },

  async updateTripItinerary(tripId: string, newItinerary: GeneratedItinerary): Promise<TripWithDetails | null> {
    const existing = await this.getTripById(tripId);
    if (!existing) return null;

    const updatedTrip: TripWithDetails = {
      ...existing,
      updatedAt: new Date().toISOString(),
      days: newItinerary.days.map((d) => {
        const dayId = `day_${tripId}_${d.dayNumber}`;
        return {
          id: dayId,
          tripId,
          date: d.date,
          dayNumber: d.dayNumber,
          notes: d.notes || d.theme || null,
          activities: d.activities.map((a, aIdx) => ({
            id: `act_${dayId}_${aIdx + 1}`,
            tripDayId: dayId,
            name: a.name,
            category: a.category,
            description: a.description,
            startTime: a.startTime,
            duration: a.duration,
            estimatedCost: Number(a.estimatedCost || 0),
            travelTimeFromPrevious: a.travelTimeFromPrevious || null,
            address: a.address || null,
            latitude: a.latitude ?? null,
            longitude: a.longitude ?? null,
            placeId: a.placeId || null,
            isVerified: a.isVerified ?? (a.source === "Verified Place"),
            source: a.source || "AI Suggested",
          })),
        };
      }),
      recommendations: (newItinerary.recommendations || []).map((r, rIdx) => ({
        id: `rec_${tripId}_${rIdx + 1}`,
        tripId,
        name: r.name,
        category: r.category,
        reason: r.reason,
        estimatedCost: Number(r.estimatedCost || 0),
        address: r.address || null,
        latitude: r.latitude ?? null,
        longitude: r.longitude ?? null,
        placeId: r.placeId || null,
        isVerified: r.isVerified ?? false,
      })),
    };

    const localTrips = getLocalTrips();
    const idx = localTrips.findIndex((t) => t.id === tripId);
    if (idx !== -1) {
      localTrips[idx] = updatedTrip;
      saveLocalTrips(localTrips);
    }

    return updatedTrip;
  },

  async deleteTrip(tripId: string): Promise<boolean> {
    if (await canUsePrisma()) {
      try {
        await prisma.trip.delete({ where: { id: tripId } });
        return true;
      } catch (err) {
        console.warn("Prisma deleteTrip failed:", err);
      }
    }

    const localTrips = getLocalTrips();
    const filtered = localTrips.filter((t) => t.id !== tripId);
    saveLocalTrips(filtered);
    return true;
  },
};
