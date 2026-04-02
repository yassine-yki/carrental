import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { bookings, cars } from "@/db/schema";
import { eq, and, or, lte, gte, notInArray } from "drizzle-orm";
import { bookingSchema } from "@/lib/validations";
import { calculateRentalPrice } from "@/lib/utils";
import { autoTransitionBookings } from "@/db/auto-transition";

// POST — create a new booking
export async function POST(request: NextRequest) {
  try {
    // Transition expired bookings first so availability is accurate
    await autoTransitionBookings();

    const body = await request.json();

    // Validate input
    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 1. Check car exists and is available
    const [car] = await db
      .select()
      .from(cars)
      .where(and(eq(cars.id, data.carId), eq(cars.status, "available")))
      .limit(1);

    if (!car) {
      return NextResponse.json(
        { error: "Car not found or unavailable" },
        { status: 404 }
      );
    }

    // 2. Check for overlapping bookings (the most critical query)
    // A booking overlaps if: existing.start < new.end AND existing.end > new.start
    const overlapping = await db
      .select({ id: bookings.id })
      .from(bookings)
      .where(
        and(
          eq(bookings.carId, data.carId),
          notInArray(bookings.status, ["cancelled", "completed"]),
          lte(bookings.startDate, data.endDate),
          gte(bookings.endDate, data.startDate)
        )
      )
      .limit(1);

    if (overlapping.length > 0) {
      return NextResponse.json(
        { error: "Car is not available for the selected dates" },
        { status: 409 }
      );
    }

    // 3. Calculate pricing (snapshot at booking time)
    const { totalDays, totalPrice } = calculateRentalPrice(
      car.pricePerDay,
      data.startDate,
      data.endDate
    );

    if (totalDays <= 0) {
      return NextResponse.json(
        { error: "Invalid date range" },
        { status: 400 }
      );
    }

    if (totalDays < 3) {
      return NextResponse.json(
        { error: "La durée minimale de location est de 3 jours" },
        { status: 400 }
      );
    }

    // 4. Create the booking
    const [booking] = await db
      .insert(bookings)
      .values({
        carId: data.carId,
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail || null,
        startDate: data.startDate,
        endDate: data.endDate,
        totalDays,
        pricePerDay: car.pricePerDay,
        totalPrice,
        status: "pending",
        paymentMethod: "cash",
        whatsappConsent: true,
        notes: data.notes || null,
      })
      .returning();

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error("POST /api/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}

// GET — check availability for a car + date range
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const carId = searchParams.get("carId");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  if (!carId || !startDate || !endDate) {
    return NextResponse.json(
      { error: "carId, startDate, and endDate are required" },
      { status: 400 }
    );
  }

  try {
    const overlapping = await db
      .select({ id: bookings.id })
      .from(bookings)
      .where(
        and(
          eq(bookings.carId, Number(carId)),
          notInArray(bookings.status, ["cancelled", "completed"]),
          lte(bookings.startDate, endDate),
          gte(bookings.endDate, startDate)
        )
      )
      .limit(1);

    return NextResponse.json({ available: overlapping.length === 0 });
  } catch (error) {
    console.error("GET /api/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to check availability" },
      { status: 500 }
    );
  }
}
