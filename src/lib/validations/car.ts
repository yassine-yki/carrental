import { z } from "zod";

export const carSchema = z.object({
  brand: z.string().min(1, "Brand is required").max(50),
  model: z.string().min(1, "Model is required").max(50),
  year: z.number().int().min(2000).max(new Date().getFullYear() + 1),
  category: z.enum(["economy", "compact", "suv", "luxury", "van"]),
  seats: z.number().int().min(2).max(12),
  transmission: z.enum(["manual", "automatic"]),
  fuelType: z.enum(["gasoline", "diesel", "hybrid", "electric"]),
  pricePerDay: z.number().positive("Price must be positive"),
  status: z.enum(["available", "maintenance", "retired"]).default("available"),
  imageUrl: z.string().url().optional().or(z.literal("")),
  description: z.string().max(1000).optional(),
});

export type CarFormData = z.infer<typeof carSchema>;
