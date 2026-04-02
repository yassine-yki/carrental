import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cars } from "@/db/schema";
import { eq, and, gte, lte, sql, type SQL } from "drizzle-orm";
import { autoTransitionBookings } from "@/db/auto-transition";

export async function GET(request: NextRequest) {
  try {
    // Free up cars whose bookings have expired
    await autoTransitionBookings();

    const { searchParams } = request.nextUrl;

    const category = searchParams.get("category");
    const transmission = searchParams.get("transmission");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const seats = searchParams.get("seats");

    const conditions: SQL[] = [eq(cars.status, "available")];

    if (category && category !== "all") {
      conditions.push(sql`${cars.category} = ${category}`);
    }
    if (transmission && transmission !== "all") {
      conditions.push(sql`${cars.transmission} = ${transmission}`);
    }
    if (minPrice) {
      conditions.push(gte(cars.pricePerDay, Number(minPrice)));
    }
    if (maxPrice) {
      conditions.push(lte(cars.pricePerDay, Number(maxPrice)));
    }
    if (seats) {
      conditions.push(gte(cars.seats, Number(seats)));
    }

    const results = await db
      .select()
      .from(cars)
      .where(and(...conditions))
      .orderBy(cars.pricePerDay);

    return NextResponse.json(results);
  } catch (error) {
    console.error("GET /api/cars error:", error);
    return NextResponse.json(
      { error: "Failed to fetch cars" },
      { status: 500 }
    );
  }
}
