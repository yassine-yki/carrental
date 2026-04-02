import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// ── Cars ────────────────────────────────────────────────────────
// Each row = one car in your fleet
export const cars = sqliteTable("cars", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  // Basic info
  brand: text("brand").notNull(),           // "Toyota", "Dacia", "Mercedes"
  model: text("model").notNull(),           // "Corolla", "Logan", "C-Class"
  year: integer("year").notNull(),          // 2023
  // Categorization
  category: text("category", {
    enum: ["economy", "compact", "suv", "luxury", "van"],
  }).notNull(),
  // Specs
  seats: integer("seats").notNull().default(5),
  transmission: text("transmission", {
    enum: ["manual", "automatic"],
  }).notNull().default("manual"),
  fuelType: text("fuel_type", {
    enum: ["gasoline", "diesel", "hybrid", "electric"],
  }).notNull().default("gasoline"),
  // Pricing
  pricePerDay: real("price_per_day").notNull(),  // in your local currency (MAD)
  // Status
  status: text("status", {
    enum: ["available", "maintenance", "retired"],
  }).notNull().default("available"),
  // Primary image URL (for list views — avoids a JOIN for the card thumbnail)
  imageUrl: text("image_url"),
  // Description (optional, shown on detail page)
  description: text("description"),
  // Timestamps
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

// ── Car images ──────────────────────────────────────────────────
// Multiple images per car (gallery on the detail page)
export const carImages = sqliteTable("car_images", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  carId: integer("car_id")
    .notNull()
    .references(() => cars.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  alt: text("alt"),                         // accessibility text
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

// ── Bookings ────────────────────────────────────────────────────
// Each row = one reservation from a customer
export const bookings = sqliteTable("bookings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  // Which car
  carId: integer("car_id")
    .notNull()
    .references(() => cars.id, { onDelete: "restrict" }),
  // Customer info (no account needed — form data only)
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email"),     // optional
  // Rental dates (datetime: "2025-07-15T10:00")
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  // Pricing snapshot (calculated at booking time, never recalculated)
  totalDays: integer("total_days").notNull(),
  pricePerDay: real("price_per_day").notNull(),  // frozen from car.pricePerDay
  totalPrice: real("total_price").notNull(),
  // Status
  status: text("status", {
    enum: ["pending", "confirmed", "active", "completed", "cancelled"],
  }).notNull().default("pending"),
  // Payment
  paymentMethod: text("payment_method", {
    enum: ["cash", "online"],
  }).notNull().default("cash"),
  // WhatsApp consent
  whatsappConsent: integer("whatsapp_consent", { mode: "boolean" }).notNull().default(false),
  // Notes (admin can add pickup/return notes)
  notes: text("notes"),
  // Timestamps
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

// ── Type exports ────────────────────────────────────────────────
// These are the TypeScript types derived from the schema.
// Use them everywhere — API routes, components, validation.
export type Car = typeof cars.$inferSelect;
export type NewCar = typeof cars.$inferInsert;
export type CarImage = typeof carImages.$inferSelect;
export type NewCarImage = typeof carImages.$inferInsert;
export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
