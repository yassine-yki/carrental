import { db } from "./index";
import { cars, carImages, bookings } from "./schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data (order matters — foreign keys)
  await db.delete(bookings);
  await db.delete(carImages);
  await db.delete(cars);

  // ── Insert cars ─────────────────────────────────────────────
  const carsData = [
    {
      brand: "Dacia",
      model: "Logan",
      year: 2024,
      category: "economy" as const,
      seats: 5,
      transmission: "manual" as const,
      fuelType: "gasoline" as const,
      pricePerDay: 250,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=600&h=400&fit=crop",
      description: "Reliable and fuel-efficient. Perfect for city driving and short trips. The most popular rental choice in Morocco.",
    },
    {
      brand: "Renault",
      model: "Clio 5",
      year: 2024,
      category: "economy" as const,
      seats: 5,
      transmission: "manual" as const,
      fuelType: "gasoline" as const,
      pricePerDay: 280,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&h=400&fit=crop",
      description: "Modern design with excellent fuel economy. Comfortable for up to 5 passengers with generous trunk space.",
    },
    {
      brand: "Peugeot",
      model: "208",
      year: 2023,
      category: "compact" as const,
      seats: 5,
      transmission: "automatic" as const,
      fuelType: "gasoline" as const,
      pricePerDay: 320,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
      description: "Stylish compact with automatic transmission. Great for navigating Casablanca traffic with ease.",
    },
    {
      brand: "Volkswagen",
      model: "Golf 8",
      year: 2024,
      category: "compact" as const,
      seats: 5,
      transmission: "automatic" as const,
      fuelType: "diesel" as const,
      pricePerDay: 400,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop",
      description: "Premium compact with diesel efficiency. Ideal for long highway drives to Marrakech or Fes.",
    },
    {
      brand: "Dacia",
      model: "Duster",
      year: 2024,
      category: "suv" as const,
      seats: 5,
      transmission: "manual" as const,
      fuelType: "diesel" as const,
      pricePerDay: 450,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop",
      description: "Rugged SUV perfect for Atlas mountain roads and desert excursions. High clearance, reliable 4x2.",
    },
    {
      brand: "Hyundai",
      model: "Tucson",
      year: 2023,
      category: "suv" as const,
      seats: 5,
      transmission: "automatic" as const,
      fuelType: "hybrid" as const,
      pricePerDay: 550,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1533473359331-2969f3c6eed9?w=600&h=400&fit=crop",
      description: "Modern hybrid SUV with low fuel costs. Spacious interior, perfect for family road trips across Morocco.",
    },
    {
      brand: "Mercedes-Benz",
      model: "C-Class",
      year: 2023,
      category: "luxury" as const,
      seats: 5,
      transmission: "automatic" as const,
      fuelType: "diesel" as const,
      pricePerDay: 800,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop",
      description: "Elegant luxury sedan. Premium comfort for business travel or special occasions.",
    },
    {
      brand: "BMW",
      model: "Series 3",
      year: 2024,
      category: "luxury" as const,
      seats: 5,
      transmission: "automatic" as const,
      fuelType: "gasoline" as const,
      pricePerDay: 850,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop",
      description: "Dynamic driving experience with luxury comfort. The ultimate driving machine for your Moroccan journey.",
    },
    {
      brand: "Citroën",
      model: "Berlingo",
      year: 2023,
      category: "van" as const,
      seats: 7,
      transmission: "manual" as const,
      fuelType: "diesel" as const,
      pricePerDay: 400,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=600&h=400&fit=crop",
      description: "Spacious 7-seater van. Ideal for large families or group travel with plenty of luggage space.",
    },
    {
      brand: "Renault",
      model: "Kangoo",
      year: 2024,
      category: "van" as const,
      seats: 5,
      transmission: "manual" as const,
      fuelType: "diesel" as const,
      pricePerDay: 350,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&h=400&fit=crop",
      description: "Versatile van with massive cargo space. Perfect for moving equipment or extended trips with heavy luggage.",
    },
    {
      brand: "Fiat",
      model: "500",
      year: 2023,
      category: "economy" as const,
      seats: 4,
      transmission: "automatic" as const,
      fuelType: "gasoline" as const,
      pricePerDay: 300,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1595787572833-57f0349e12de?w=600&h=400&fit=crop",
      description: "Iconic city car. Easy to park anywhere in the medina. Automatic for stress-free urban driving.",
    },
    {
      brand: "Toyota",
      model: "Land Cruiser",
      year: 2022,
      category: "suv" as const,
      seats: 7,
      transmission: "automatic" as const,
      fuelType: "diesel" as const,
      pricePerDay: 1200,
      status: "available" as const,
      imageUrl: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=600&h=400&fit=crop",
      description: "The king of off-road. True 4x4 for Sahara desert adventures and rugged terrain. Seats 7 comfortably.",
    },
  ];

  const insertedCars = await db.insert(cars).values(carsData).returning();
  console.log(`✅ Inserted ${insertedCars.length} cars`);

  // ── Insert sample bookings ──────────────────────────────────
  const bookingsData = [
    {
      carId: insertedCars[0].id,
      customerName: "Ahmed Benali",
      customerPhone: "+212 6 12 34 56 78",
      customerEmail: "ahmed@example.com",
      startDate: "2025-07-10T09:00",
      endDate: "2025-07-14T18:00",
      totalDays: 4,
      pricePerDay: 250,
      totalPrice: 1000,
      status: "confirmed" as const,
      paymentMethod: "cash" as const,
      whatsappConsent: true,
    },
    {
      carId: insertedCars[4].id,
      customerName: "Marie Dupont",
      customerPhone: "+33 6 98 76 54 32",
      customerEmail: "marie.dupont@example.com",
      startDate: "2025-07-15T10:00",
      endDate: "2025-07-22T10:00",
      totalDays: 7,
      pricePerDay: 450,
      totalPrice: 3150,
      status: "pending" as const,
      paymentMethod: "cash" as const,
      whatsappConsent: true,
    },
    {
      carId: insertedCars[6].id,
      customerName: "Youssef El Amrani",
      customerPhone: "+212 6 55 44 33 22",
      startDate: "2025-07-01T08:00",
      endDate: "2025-07-05T17:00",
      totalDays: 4,
      pricePerDay: 800,
      totalPrice: 3200,
      status: "completed" as const,
      paymentMethod: "cash" as const,
      whatsappConsent: true,
    },
  ];

  const insertedBookings = await db.insert(bookings).values(bookingsData).returning();
  console.log(`✅ Inserted ${insertedBookings.length} sample bookings`);

  console.log("\n🎉 Seed complete!");
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
