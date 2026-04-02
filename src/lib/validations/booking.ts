import { z } from "zod";

const datetimeRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export const bookingSchema = z
  .object({
    carId: z.number().int().positive(),
    customerName: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(100),
    customerPhone: z
      .string()
      .min(8, "Phone number must be at least 8 digits")
      .max(20),
    customerEmail: z.string().email("Invalid email").optional().or(z.literal("")),
    startDate: z.string().regex(datetimeRegex, "Format attendu : YYYY-MM-DDTHH:mm"),
    endDate: z.string().regex(datetimeRegex, "Format attendu : YYYY-MM-DDTHH:mm"),
    whatsappConsent: z.literal(true, {
      error: "Vous devez accepter d'être contacté via WhatsApp",
    }),
    notes: z.string().max(500).optional(),
  })
  .refine(
    (data) => new Date(data.startDate) >= new Date(new Date().toISOString().split("T")[0]),
    { message: "La date de début ne peut pas être dans le passé", path: ["startDate"] }
  )
  .refine(
    (data) => new Date(data.endDate) > new Date(data.startDate),
    { message: "La date de retour doit être après la date de prise en charge", path: ["endDate"] }
  )
  .refine(
    (data) => {
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);
      const diffMs = end.getTime() - start.getTime();
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      return diffDays >= 3;
    },
    { message: "La durée minimale de location est de 3 jours", path: ["endDate"] }
  );

export type BookingFormData = z.infer<typeof bookingSchema>;
