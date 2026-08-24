"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FormState {
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  reason: string;
}

const initialState: FormState = {
  patientName: "",
  phone: "",
  email: "",
  preferredDate: "",
  preferredTime: "",
  reason: "",
};

const inputClasses =
  "w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 outline-none transition-colors focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15";

const labelClasses = "mb-1.5 block text-sm font-medium text-ink";

export function AppointmentForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setErrorMessage(null);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();

      if (!response.ok) {
        if (payload.details?.fieldErrors) {
          const fieldErrors: Record<string, string> = {};
          for (const [field, messages] of Object.entries(payload.details.fieldErrors)) {
            if (Array.isArray(messages) && messages.length > 0) {
              fieldErrors[field] = messages[0] as string;
            }
          }
          setErrors(fieldErrors);
        }
        setErrorMessage(payload.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-teal-600/20 bg-teal-50 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-teal-700" strokeWidth={1.5} />
        <h3 className="font-display text-2xl text-teal-900">Request Received</h3>
        <p className="max-w-md text-sm text-teal-800/70">
          Thank you. Your appointment request has been received and the clinic will contact you
          shortly to confirm your visit.
        </p>
        <Button variant="ghost" size="md" className="border border-teal-700/20" onClick={() => setStatus("idle")}>
          Book Another Appointment
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="patientName" className={labelClasses}>
            Patient Name
          </label>
          <input
            id="patientName"
            required
            className={inputClasses}
            value={form.patientName}
            onChange={(e) => update("patientName", e.target.value)}
            placeholder="Full name"
          />
          {errors.patientName && <p className="mt-1.5 text-xs text-red-600">{errors.patientName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            required
            className={inputClasses}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="e.g. +91 98765 43210"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClasses}>
          Email <span className="font-normal text-ink-soft/60">(optional)</span>
        </label>
        <input
          id="email"
          type="email"
          className={inputClasses}
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="you@example.com"
        />
        {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="preferredDate" className={labelClasses}>
            Preferred Date
          </label>
          <input
            id="preferredDate"
            type="date"
            required
            min={today}
            className={inputClasses}
            value={form.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
          />
          {errors.preferredDate && <p className="mt-1.5 text-xs text-red-600">{errors.preferredDate}</p>}
        </div>

        <div>
          <label htmlFor="preferredTime" className={labelClasses}>
            Preferred Time
          </label>
          <input
            id="preferredTime"
            type="time"
            required
            className={inputClasses}
            value={form.preferredTime}
            onChange={(e) => update("preferredTime", e.target.value)}
          />
          {errors.preferredTime && <p className="mt-1.5 text-xs text-red-600">{errors.preferredTime}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="reason" className={labelClasses}>
          Reason for Visit
        </label>
        <textarea
          id="reason"
          required
          rows={4}
          className={inputClasses}
          value={form.reason}
          onChange={(e) => update("reason", e.target.value)}
          placeholder="Briefly describe your concern or the treatment you're seeking"
        />
        {errors.reason && <p className="mt-1.5 text-xs text-red-600">{errors.reason}</p>}
      </div>

      {errorMessage && !Object.keys(errors).length && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>
      )}

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === "submitting" ? "Sending Request…" : "Book Appointment"}
      </Button>

      <p className="text-center text-xs text-ink-soft/60">
        Your information is kept private and is only visible to clinic staff.
      </p>
    </form>
  );
}
