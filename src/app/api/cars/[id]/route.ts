import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cars, carImages } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const carId = Number(id);

    if (isNaN(carId)) {
      return NextResponse.json({ error: "Invalid car ID" }, { status: 400 });
    }

    const [car] = await db.select().from(cars).where(eq(cars.id, carId)).limit(1);

    if (!car) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    // Fetch gallery images
    const images = await db
      .select()
      .from(carImages)
      .where(eq(carImages.carId, carId))
      .orderBy(carImages.sortOrder);

    return NextResponse.json({ ...car, images });
  } catch (error) {
    console.error("GET /api/cars/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch car" },
      { status: 500 }
    );
  }
}
