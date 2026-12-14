import { z } from "zod";

// ==========================================
// USER INPUT VALIDATION (Planner Form)
// ==========================================
export const plannerInputSchema = z.object({
  destination: z
    .string()
    .min(2, "Destination must be at least 2 characters")
    .max(100, "Destination must be under 100 characters"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  travelersCount: z.coerce
    .number()
    .min(1, "At least 1 traveler required")
    .max(20, "Maximum 20 travelers per group"),
  budget: z.coerce
    .number()
    .min(50, "Budget must be at least ₹50")
    .max(10000000, "Budget must be realistic"),
  currency: z.string().default("INR"),
  travelStyle: z.string().min(1, "Please select a travel style"),
  interests: z.array(z.string()).min(1, "Select at least 1 interest"),
  dietaryPrefs: z.array(z.string()).default([]),
  accommodationPref: z.string().min(1, "Select accommodation preference"),
});

export type PlannerInput = z.infer<typeof plannerInputSchema>;

// ==========================================
// AI GENERATED ITINERARY VALIDATION
// ==========================================
export const activitySchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  description: z.string().min(1),
  startTime: z.string().default("09:00"),
  duration: z.string().default("1h 30m"),
  estimatedCost: z.coerce.number().min(0).default(0),
  travelTimeFromPrevious: z.string().optional().default("15m transit"),
  address: z.string().optional().nullable(),
  latitude: z.number().optional().nullable(),
  longitude: z.number().optional().nullable(),
  placeId: z.string().optional().nullable(),
  isVerified: z.boolean().default(false),
  source: z
    .enum(["AI Suggested", "Verified Place", "Address Unverified", "User Provided"])
    .default("AI Suggested"),
});

export type GeneratedActivity = z.infer<typeof activitySchema>;

export const tripDaySchema = z.object({
  dayNumber: z.number().min(1),
  date: z.string(),
  theme: z.string().optional(),
  notes: z.string().optional().nullable(),
  activities: z.array(activitySchema).min(1, "At least one activity per day required"),
});

export type GeneratedTripDay = z.infer<typeof tripDaySchema>;

export const recommendationSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  reason: z.string().min(1),
  estimatedCost: z.coerce.number().min(0).default(0),
  address: z.string().optional().nullable(),
  latitude: z.number().optional().nullable(),
  longitude: z.number().optional().nullable(),
  placeId: z.string().optional().nullable(),
  isVerified: z.boolean().default(false),
});

export type GeneratedRecommendation = z.infer<typeof recommendationSchema>;

export const generatedItinerarySchema = z.object({
  destination: z.string().max(100),
  summary: z.string().min(10),
  totalEstimatedCost: z.coerce.number().min(0),
  days: z.array(tripDaySchema).min(1),
  recommendations: z.array(recommendationSchema).default([]),
});

export type GeneratedItinerary = z.infer<typeof generatedItinerarySchema>;

// ==========================================
// CHAT MODIFICATION PROMPT VALIDATION
// ==========================================
export const tripModificationSchema = z.object({
  tripId: z.string().min(1, "Trip ID is required"),
  prompt: z
    .string()
    .min(3, "Modification prompt must be at least 3 characters")
    .max(500, "Modification prompt must be 500 characters or less"),
});

export type TripModificationInput = z.infer<typeof tripModificationSchema>;

// ==========================================
// USER PREFERENCES VALIDATION
// ==========================================
export const userPreferenceSchema = z.object({
  dietaryPreferences: z.array(z.string()).default([]),
  travelStyles: z.array(z.string()).default([]),
  accommodationPref: z.string().optional(),
  defaultBudget: z.coerce.number().optional(),
});

export type UserPreferenceInput = z.infer<typeof userPreferenceSchema>;
