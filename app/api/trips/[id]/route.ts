import { NextRequest, NextResponse } from "next/server";
import { tripRepository } from "@/lib/db/trip-repository";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const trip = await tripRepository.getTripById(params.id);

    if (!trip) {
      return NextResponse.json(
        { success: false, error: "Trip not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, trip });
  } catch (error) {
    console.error(`GET /api/trips/${params.id} error:`, error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch trip" },
      { status: 500 }
    );
  }
}
