"use server";

import { revalidatePath } from "next/cache";
import {
  plannerInputSchema,
  tripModificationSchema,
  userPreferenceSchema,
} from "@/lib/validations/trip-schema";
import { aiProvider } from "@/lib/ai/ai-provider";
import { tripRepository } from "@/lib/db/trip-repository";
import { getCurrentUser } from "@/lib/auth";

export interface ActionResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Server Action: Generate a new Trip itinerary via AI Provider
 */
export async function generateTripAction(
  rawInput: unknown
): Promise<ActionResponse<{ tripId: string }>> {
  try {
    // 1. Zod input validation
    const parsedInput = plannerInputSchema.safeParse(rawInput);
    if (!parsedInput.success) {
      const errorMsg = parsedInput.error.errors.map((e) => e.message).join(", ");
      return { success: false, error: errorMsg };
    }

    const input = parsedInput.data;
    const user = await getCurrentUser();

    // 2. Synthesize itinerary via AI Provider
    const generatedItinerary = await aiProvider.generateItinerary(input);

    // 3. Persist trip and relational days/activities to database
    const savedTrip = await tripRepository.createTrip(
      {
        ...input,
        userId: user?.id,
      },
      generatedItinerary
    );

    // 4. Invalidate trips cache
    revalidatePath("/trips");

    return {
      success: true,
      data: { tripId: savedTrip.id },
    };
  } catch (error: unknown) {
    console.error("generateTripAction error:", error);
    const message = error instanceof Error ? error.message : "Failed to generate trip";
    return {
      success: false,
      error: message,
    };
  }
}

/**
 * Server Action: Modify an existing trip via Natural Language Chat
 */
export async function modifyTripAction(
  tripId: string,
  prompt: string
): Promise<ActionResponse<{ tripId: string }>> {
  try {
    // 1. Zod validation
    const parsed = tripModificationSchema.safeParse({ tripId, prompt });
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.errors.map((e) => e.message).join(", "),
      };
    }

    // 2. Load existing trip
    const existingTrip = await tripRepository.getTripById(tripId);
    if (!existingTrip) {
      return { success: false, error: "Trip not found" };
    }

    // 3. Apply modification with AI Provider
    const modifiedItinerary = await aiProvider.modifyItinerary(existingTrip, prompt);

    // 4. Update trip transactionally
    await tripRepository.updateTripItinerary(tripId, modifiedItinerary);

    // 5. Revalidate cache
    revalidatePath(`/trips/${tripId}`);
    revalidatePath("/trips");

    return {
      success: true,
      data: { tripId },
    };
  } catch (error: unknown) {
    console.error("modifyTripAction error:", error);
    const message = error instanceof Error ? error.message : "Failed to modify trip";
    return {
      success: false,
      error: message,
    };
  }
}

/**
 * Server Action: Delete a trip
 */
export async function deleteTripAction(
  tripId: string
): Promise<ActionResponse<boolean>> {
  try {
    if (!tripId || typeof tripId !== "string") {
      return { success: false, error: "Invalid Trip ID" };
    }

    await tripRepository.deleteTrip(tripId);

    revalidatePath("/trips");
    return { success: true, data: true };
  } catch (error: unknown) {
    console.error("deleteTripAction error:", error);
    return { success: false, error: "Failed to delete trip" };
  }
}

/**
 * Server Action: Update user preferences
 */
export async function updateUserPreferencesAction(
  rawPreferences: unknown
): Promise<ActionResponse<boolean>> {
  try {
    const parsed = userPreferenceSchema.safeParse(rawPreferences);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.errors.map((e) => e.message).join(", "),
      };
    }

    revalidatePath("/settings");
    return { success: true, data: true };
  } catch (error: unknown) {
    console.error("updateUserPreferencesAction error:", error);
    return { success: false, error: "Failed to update preferences" };
  }
}
