import { NextResponse } from "next/server";
import { tripRepository } from "@/lib/db/trip-repository";

export async function GET() {
  try {
    const trips = await tripRepository.listTrips();
    return NextResponse.json({ success: true, trips });
  } catch (error) {
    console.error("GET /api/trips error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch trips" },
      { status: 500 }
    );
  }
}
