import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { bookings, cars } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";

// GET — list all bookings with car brand/model
export async function GET() {
  try {
    const results = await db
      .select({
        id: bookings.id,
        carId: bookings.carId,
        carBrand: cars.brand,
        carModel: cars.model,
        customerName: bookings.customerName,
        customerPhone: bookings.customerPhone,
        customerEmail: bookings.customerEmail,
        startDate: bookings.startDate,
        endDate: bookings.endDate,
        totalDays: bookings.totalDays,
        pricePerDay: bookings.pricePerDay,
        totalPrice: bookings.totalPrice,
        status: bookings.status,
        paymentMethod: bookings.paymentMethod,
        notes: bookings.notes,
        createdAt: bookings.createdAt,
      })
      .from(bookings)
      .leftJoin(cars, eq(bookings.carId, cars.id))
      .orderBy(desc(bookings.createdAt));

    return NextResponse.json(results);
  } catch (error) {
    console.error("GET /api/admin/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}

// PATCH — update booking status
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    const validStatuses = ["pending", "confirmed", "active", "completed", "cancelled"];
    if (!id || !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: "Invalid id or status" },
        { status: 400 }
      );
    }

    const [updated] = await db
      .update(bookings)
      .set({ status, updatedAt: sql`(datetime('now'))` })
      .where(eq(bookings.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PATCH /api/admin/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to update booking" },
      { status: 500 }
    );
  }
}
