import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cars } from "@/db/schema";
import { desc, sql } from "drizzle-orm";
import { carSchema } from "@/lib/validations";

// GET — list all cars (admin sees all statuses)
export async function GET() {
  try {
    const results = await db
      .select()
      .from(cars)
      .orderBy(desc(cars.createdAt));

    return NextResponse.json(results);
  } catch (error) {
    console.error("GET /api/admin/cars error:", error);
    return NextResponse.json(
      { error: "Failed to fetch cars" },
      { status: 500 }
    );
  }
}

// POST — create a new car
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = carSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const [car] = await db.insert(cars).values(parsed.data).returning();
    return NextResponse.json(car, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/cars error:", error);
    return NextResponse.json(
      { error: "Failed to create car" },
      { status: 500 }
    );
  }
}
