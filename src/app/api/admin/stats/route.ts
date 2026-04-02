import { NextResponse } from "next/server";
import { db } from "@/db";
import { bookings, cars } from "@/db/schema";
import { eq, sql, count } from "drizzle-orm";

export async function GET() {
  try {
    // Total bookings count
    const [totalBookings] = await db
      .select({ count: count() })
      .from(bookings);

    // Pending bookings
    const [pendingBookings] = await db
      .select({ count: count() })
      .from(bookings)
      .where(eq(bookings.status, "pending"));

    // Total revenue (confirmed + completed bookings only)
    const [revenue] = await db
      .select({ total: sql<number>`COALESCE(SUM(${bookings.totalPrice}), 0)` })
      .from(bookings)
      .where(
        sql`${bookings.status} IN ('confirmed', 'completed', 'active')`
      );

    // Active cars
    const [activeCars] = await db
      .select({ count: count() })
      .from(cars)
      .where(eq(cars.status, "available"));

    return NextResponse.json({
      totalBookings: totalBookings.count,
      pendingBookings: pendingBookings.count,
      revenue: revenue.total,
      activeCars: activeCars.count,
    });
  } catch (error) {
    console.error("GET /api/admin/stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
