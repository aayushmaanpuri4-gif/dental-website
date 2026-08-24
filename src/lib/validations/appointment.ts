import { z } from "zod";

const PHONE_REGEX = /^[0-9+()\-\s]{7,20}$/;
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

export const createAppointmentSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, "Please enter a valid phone number."),
  email: z
    .union([z.string().trim().email("Please enter a valid email address."), z.literal("")])
    .optional()
    .transform((v) => (v ? v : undefined)),
  preferredDate: z
    .string()
    .refine((v) => !Number.isNaN(Date.parse(v)), "Please choose a valid date.")
    .refine((v) => {
      const date = new Date(v);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date >= today;
    }, "Preferred date cannot be in the past."),
  preferredTime: z
    .string()
    .trim()
    .regex(TIME_REGEX, "Please choose a valid time."),
  reason: z
    .string()
    .trim()
    .min(5, "Please briefly describe the reason for your visit.")
    .max(1000, "Reason is too long."),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export const updateAppointmentStatusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]),
  adminNotes: z.string().trim().max(2000).optional(),
});

export const rescheduleAppointmentSchema = z.object({
  preferredDate: z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Invalid date."),
  preferredTime: z.string().trim().regex(TIME_REGEX, "Invalid time."),
});

export const appointmentQuerySchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]).optional(),
  date: z.string().optional(),
  search: z.string().trim().max(200).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});
