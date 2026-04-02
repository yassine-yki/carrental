import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cars } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { carSchema } from "@/lib/validations";

// PUT — update a car
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const carId = Number(id);
    if (isNaN(carId)) {
      return NextResponse.json({ error: "Invalid car ID" }, { status: 400 });
    }

    const body = await request.json();
    const parsed = carSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const [updated] = await db
      .update(cars)
      .set({ ...parsed.data, updatedAt: sql`(datetime('now'))` })
      .where(eq(cars.id, carId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/admin/cars/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update car" },
      { status: 500 }
    );
  }
}

// DELETE — remove a car
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const carId = Number(id);
    if (isNaN(carId)) {
      return NextResponse.json({ error: "Invalid car ID" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(cars)
      .where(eq(cars.id, carId))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    // Foreign key constraint — car has bookings
    console.error("DELETE /api/admin/cars/[id] error:", error);
    return NextResponse.json(
      { error: "Cannot delete car with existing bookings" },
      { status: 409 }
    );
  }
}
