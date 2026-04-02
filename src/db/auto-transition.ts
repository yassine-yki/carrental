import { db } from "@/db";
import { bookings } from "@/db/schema";
import { sql, and, lte, eq } from "drizzle-orm";

/**
 * Transitions bookings whose end_date has passed:
 *   - confirmed/active → completed  (rental period ended)
 *   - pending → cancelled            (never confirmed, expired)
 *
 * Call this before any availability check or listing query.
 * It's idempotent — running it multiple times is safe.
 */
export async function autoTransitionBookings() {
  const now = new Date().toISOString().slice(0, 16); // "2025-07-15T14:30"

  // Active/confirmed bookings past their end date → completed
  await db
    .update(bookings)
    .set({ status: "completed", updatedAt: sql`(datetime('now'))` })
    .where(
      and(
        sql`${bookings.status} IN ('confirmed', 'active')`,
        lte(bookings.endDate, now)
      )
    );

  // Pending bookings past their end date → cancelled (never confirmed)
  await db
    .update(bookings)
    .set({ status: "cancelled", updatedAt: sql`(datetime('now'))` })
    .where(
      and(
        eq(bookings.status, "pending"),
        lte(bookings.endDate, now)
      )
    );
}
