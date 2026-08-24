import { appointmentRepository } from "@/lib/repositories/appointment.repository";
import {
  appointmentQuerySchema,
  createAppointmentSchema,
  rescheduleAppointmentSchema,
  updateAppointmentStatusSchema,
} from "@/lib/validations/appointment";
import { recordAuditLog } from "@/lib/audit";
import { ApiError } from "@/lib/api-utils";
import { z } from "zod";

export const appointmentService = {
  async book(rawInput: unknown) {
    const input = createAppointmentSchema.parse(rawInput);
    const appointment = await appointmentRepository.create({
      patientName: input.patientName,
      phone: input.phone,
      email: input.email,
      preferredDate: new Date(input.preferredDate),
      preferredTime: input.preferredTime,
      reason: input.reason,
    });

    await recordAuditLog({
      action: "APPOINTMENT_BOOKED",
      entityType: "Appointment",
      entityId: appointment.id,
    });

    return appointment;
  },

  async list(rawQuery: unknown) {
    const query = appointmentQuerySchema.parse(rawQuery);
    return appointmentRepository.findMany(query);
  },

  async updateStatus(id: string, rawInput: unknown, adminUserId: string) {
    const input = updateAppointmentStatusSchema.parse(rawInput);
    const existing = await appointmentRepository.findById(id);
    if (!existing) throw new ApiError(404, "Appointment not found.");

    const updated = await appointmentRepository.update(id, {
      status: input.status,
      adminNotes: input.adminNotes,
    });

    await recordAuditLog({
      userId: adminUserId,
      action: "APPOINTMENT_STATUS_UPDATED",
      entityType: "Appointment",
      entityId: id,
      metadata: { from: existing.status, to: input.status },
    });

    return updated;
  },

  async reschedule(id: string, rawInput: unknown, adminUserId: string) {
    const input = rescheduleAppointmentSchema.parse(rawInput);
    const existing = await appointmentRepository.findById(id);
    if (!existing) throw new ApiError(404, "Appointment not found.");

    const updated = await appointmentRepository.update(id, {
      preferredDate: new Date(input.preferredDate),
      preferredTime: input.preferredTime,
    });

    await recordAuditLog({
      userId: adminUserId,
      action: "APPOINTMENT_RESCHEDULED",
      entityType: "Appointment",
      entityId: id,
    });

    return updated;
  },
};

export const appointmentIdParamSchema = z.string().min(1);
