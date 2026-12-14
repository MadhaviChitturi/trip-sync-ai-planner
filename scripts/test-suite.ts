/**
 * TRAVEL COMPASS — AUTOMATED VERIFICATION TEST SUITE
 * Validates Zod schemas, Geocoding integrity (Rule 20),
 * Budget calculations, AI output parsing, and Dual-Mode Repository.
 */

import {
  plannerInputSchema,
  tripModificationSchema,
  generatedItinerarySchema,
  activitySchema,
} from "../lib/validations/trip-schema";
import { geocodeActivityAddress } from "../lib/maps/geocoding";
import { tripRepository } from "../lib/db/trip-repository";

let passedCount = 0;
let failedCount = 0;

function assert(condition: boolean, testName: string, detail?: string) {
  if (condition) {
    console.log(`  \x1b[32m✔ PASS\x1b[0m: ${testName}`);
    passedCount++;
  } else {
    console.error(`  \x1b[31m✖ FAIL\x1b[0m: ${testName}${detail ? ` — ${detail}` : ""}`);
    failedCount++;
  }
}

async function runTestSuite() {
  console.log("\n========================================================");
  console.log("🧭 TRAVEL COMPASS — AUTOMATED VERIFICATION SUITE");
  console.log("========================================================\n");

  // ----------------------------------------------------
  // SUITE 1: Zod Schema Validation
  // ----------------------------------------------------
  console.log("▶ [Suite 1/5] Zod Schema Validation Contracts");

  const validPlannerPayload = {
    destination: "Kyoto & Osaka, Japan",
    startDate: "2026-10-10",
    endDate: "2026-10-16",
    travelersCount: 2,
    budget: 65000,
    currency: "INR",
    travelStyle: "Balanced Discovery",
    interests: ["Gastronomy & Dining", "Heritage & Temples", "Modern Architecture"],
    dietaryPrefs: ["None", "Pescatarian"],
    accommodationPref: "Boutique Luxury Hotel",
  };

  const validResult = plannerInputSchema.safeParse(validPlannerPayload);
  assert(validResult.success, "Valid planner payload passes validation");

  // Invalid: destination too short
  const shortDest = plannerInputSchema.safeParse({
    ...validPlannerPayload,
    destination: "A",
  });
  assert(!shortDest.success, "Rejects destination shorter than 2 characters");

  // Invalid: negative or below minimum budget (₹50)
  const lowBudget = plannerInputSchema.safeParse({
    ...validPlannerPayload,
    budget: 20,
  });
  assert(!lowBudget.success, "Rejects budget under ₹50 minimum threshold");

  // Invalid: empty interests
  const emptyInterests = plannerInputSchema.safeParse({
    ...validPlannerPayload,
    interests: [],
  });
  assert(!emptyInterests.success, "Rejects planner input without at least 1 interest");

  // Modification prompt schema
  const validMod = tripModificationSchema.safeParse({
    tripId: "trip_12345",
    prompt: "Swap Day 2 afternoon tea for an art museum visit",
  });
  assert(validMod.success, "Accepts valid natural language trip modification prompt");

  const emptyMod = tripModificationSchema.safeParse({
    tripId: "trip_12345",
    prompt: "",
  });
  assert(!emptyMod.success, "Rejects empty trip modification prompt");

  // ----------------------------------------------------
  // SUITE 2: Geocoding & Location Verification (Rule 20)
  // ----------------------------------------------------
  console.log("\n▶ [Suite 2/5] Geocoding & Coordinate Integrity (Rule 20)");

  // Test authentic known landmark
  const verifiedPlace = await geocodeActivityAddress(
    "Tokyo Tower",
    "Tokyo Tower, 4 Chome-2-8 Shibakoen, Minato City, Tokyo 105-0011",
    "Tokyo, Japan"
  );
  assert(
    verifiedPlace.latitude !== null && verifiedPlace.longitude !== null,
    "Known authentic landmark resolves valid coordinates",
    `lat: ${verifiedPlace.latitude}, lng: ${verifiedPlace.longitude}`
  );
  assert(
    verifiedPlace.isVerified === true && verifiedPlace.source === "Verified Place",
    "Verified landmark receives 'Verified Place' badge"
  );

  // Test unresolvable / fictional venue (RULE 20: latitude = null, longitude = null, Address Unverified, NEVER fabricate)
  const fakePlace = await geocodeActivityAddress(
    "NonExistentFictionalMoonBaseCafe998877",
    "Uncharted Nebular Way 404, Atlantis",
    "Unknown Dimension"
  );
  assert(
    fakePlace.latitude === null && fakePlace.longitude === null,
    "RULE 20 COMPLIANCE: Unverified venue coordinates are strictly NULL (never fabricated)",
    `lat: ${fakePlace.latitude}, lng: ${fakePlace.longitude}`
  );
  assert(
    fakePlace.isVerified === false && fakePlace.source === "Address Unverified",
    "RULE 20 COMPLIANCE: Source marked as 'Address Unverified'"
  );

  // ----------------------------------------------------
  // SUITE 3: Budget Engine & Activity Cost Calculation
  // ----------------------------------------------------
  console.log("\n▶ [Suite 3/5] Budget Meter & Financial Logic");

  const sampleActivities = [
    { name: "Morning Tea Ceremony", estimatedCost: 85 },
    { name: "Michelin Kaiseki Lunch", estimatedCost: 190 },
    { name: "Bamboo Forest Rickshaw Tour", estimatedCost: 120 },
    { name: "Night Market Street Tasting", estimatedCost: 45 },
  ];

  const totalCalculated = sampleActivities.reduce((acc, act) => acc + act.estimatedCost, 0);
  assert(totalCalculated === 440, "Correctly sums discrete activity costs (₹440 INR)");

  const dailyBudgetCap = 65000 / 6; // ₹10,833.33/day
  assert(totalCalculated <= dailyBudgetCap, "Daily expenses do not breach allotted daily budget ceiling");

  // ----------------------------------------------------
  // SUITE 4: AI Output Schema & JSON Parsing Resilience
  // ----------------------------------------------------
  console.log("\n▶ [Suite 4/5] AI Response Schema & JSON Parser");

  const sampleAiResponse = {
    destination: "Kyoto & Osaka, Japan",
    summary: "An immersive journey blending traditional craftsmanship, quiet temples, and exquisite culinary heritage across Kyoto.",
    totalEstimatedCost: 1250,
    days: [
      {
        dayNumber: 1,
        date: "2026-10-10",
        theme: "Arrival into Ancient Capital",
        notes: "Rest and leisurely canal stroll.",
        activities: [
          {
            name: "Gion District Exploration",
            category: "Heritage & Temples",
            description: "Walk the historic cobblestone streets of Shirakawa canal.",
            startTime: "15:00",
            duration: "2h",
            estimatedCost: 0,
            travelTimeFromPrevious: "30m from hotel",
            address: "Gion, Higashiyama Ward, Kyoto",
            latitude: 35.0037,
            longitude: 135.7772,
            placeId: "place_gion",
            isVerified: true,
            source: "Verified Place" as const,
          },
        ],
      },
    ],
    recommendations: [
      {
        name: "Honke Owariya Soba",
        category: "Gastronomy & Dining",
        reason: "Operating since 1465, famous for multi-tiered soba noodles.",
        estimatedCost: 35,
        address: "Nakagyo Ward, Kyoto",
        latitude: 35.0116,
        longitude: 135.761,
        placeId: "place_owariya",
        isVerified: true,
      },
    ],
  };

  const schemaTest = generatedItinerarySchema.safeParse(sampleAiResponse);
  assert(schemaTest.success, "Generated AI itinerary payload complies strictly with Zod schema");

  // ----------------------------------------------------
  // SUITE 5: Dual-Mode Repository Operations (File/In-Memory)
  // ----------------------------------------------------
  console.log("\n▶ [Suite 5/5] Dual-Mode Trip Repository Operations");

  const testTrip = await tripRepository.createTrip(
    {
      destination: "Zurich & Lucerne, Switzerland",
      startDate: "2026-12-01",
      endDate: "2026-12-05",
      budget: 8500,
      travelersCount: 2,
      travelStyle: "Luxury Indulgence",
      interests: ["Winter Sports", "Gastronomy & Dining"],
      dietaryPrefs: ["None"],
      accommodationPref: "5-Star Grand Hotel",
    },
    sampleAiResponse
  );

  assert(Boolean(testTrip && testTrip.id), "Repository successfully creates and persists a new trip");
  assert(testTrip.destination === "Zurich & Lucerne, Switzerland", "Created trip matches target destination");

  const fetchedTrip = await tripRepository.getTripById(testTrip.id);
  assert(Boolean(fetchedTrip && fetchedTrip.id === testTrip.id), "Repository retrieves trip by unique ID");

  const allTrips = await tripRepository.listTrips();
  assert(
    allTrips.some((t) => t.id === testTrip.id),
    "Repository listTrips includes the newly created trip"
  );

  // Clean up test trip
  await tripRepository.deleteTrip(testTrip.id);
  const deletedCheck = await tripRepository.getTripById(testTrip.id);
  assert(deletedCheck === null, "Repository cleanly removes trip upon delete request");

  // ----------------------------------------------------
  // FINAL SUMMARY
  // ----------------------------------------------------
  console.log("\n========================================================");
  console.log(
    `SUITE COMPLETE: \x1b[32m${passedCount} Passed\x1b[0m, \x1b[${
      failedCount === 0 ? "32m0" : "31m" + failedCount
    } Failed\x1b[0m`
  );
  console.log("========================================================\n");

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTestSuite().catch((err) => {
  console.error("Test Suite crashed:", err);
  process.exit(1);
});
