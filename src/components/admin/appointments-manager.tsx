"use client";

import { useCallback, useEffect, useState } from "react";
import { Search, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { StatusBadge } from "@/components/admin/status-badge";
import { cn } from "@/lib/utils";

interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email: string | null;
  preferredDate: string;
  preferredTime: string;
  reason: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  adminNotes: string | null;
  createdAt: string;
}

const STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const;

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function AppointmentsManager({ initialStatus = "" }: { initialStatus?: string }) {
  const [items, setItems] = useState<Appointment[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(initialStatus);
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pageSize = 15;

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (date) params.set("date", date);
    if (search) params.set("search", search);
    params.set("page", String(page));
    params.set("pageSize", String(pageSize));

    const response = await fetch(`/api/appointments?${params.toString()}`);
    const payload = await response.json();
    if (payload.success) {
      setItems(payload.data.items);
      setTotal(payload.data.total);
    }
    setLoading(false);
  }, [status, date, search, page]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial + filter-driven data fetch
    load();
  }, [load]);

  async function updateAppointment(
    id: string,
    body: { status?: string; adminNotes?: string; preferredDate?: string; preferredTime?: string },
    reschedule = false
  ) {
    const url = reschedule ? `/api/appointments/${id}/reschedule` : `/api/appointments/${id}`;
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (response.ok) {
      await load();
    }
    return response.ok;
  }

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-ink">Appointments</h1>
          <p className="mt-1 text-sm text-ink-soft">{total} total appointment{total === 1 ? "" : "s"}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 rounded-2xl border border-border-soft bg-white p-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/40" />
          <input
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search name, phone, email…"
            className="w-full rounded-xl border border-border-soft py-2 pl-9 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
          />
        </div>
        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
          className="rounded-xl border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0) + s.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setPage(1);
            setDate(e.target.value);
          }}
          className="rounded-xl border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        />
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border-soft bg-white">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-ink-soft">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading appointments…
          </div>
        ) : items.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-soft">No appointments match your filters.</p>
        ) : (
          <ul className="divide-y divide-border-soft">
            {items.map((appointment) => (
              <li key={appointment.id}>
                <button
                  type="button"
                  onClick={() => setExpanded((cur) => (cur === appointment.id ? null : appointment.id))}
                  className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left hover:bg-cream-deep/40"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{appointment.patientName}</p>
                    <p className="text-xs text-ink-soft">
                      {formatDate(appointment.preferredDate)} · {appointment.preferredTime} · {appointment.phone}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={appointment.status} />
                    {expanded === appointment.id ? (
                      <ChevronUp className="h-4 w-4 text-ink-soft" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-ink-soft" />
                    )}
                  </div>
                </button>

                {expanded === appointment.id && (
                  <AppointmentDetail appointment={appointment} onUpdate={updateAppointment} />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={cn(
                "h-8 w-8 rounded-full text-sm font-medium",
                p === page ? "bg-teal-700 text-cream" : "text-ink-soft hover:bg-teal-50"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function AppointmentDetail({
  appointment,
  onUpdate,
}: {
  appointment: Appointment;
  onUpdate: (
    id: string,
    body: { status?: string; adminNotes?: string; preferredDate?: string; preferredTime?: string },
    reschedule?: boolean
  ) => Promise<boolean>;
}) {
  const [notes, setNotes] = useState(appointment.adminNotes ?? "");
  const [newDate, setNewDate] = useState(appointment.preferredDate.split("T")[0]);
  const [newTime, setNewTime] = useState(appointment.preferredTime);
  const [saving, setSaving] = useState(false);

  return (
    <div className="space-y-4 border-t border-border-soft bg-cream-deep/30 px-5 py-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft/60">Reason for Visit</p>
        <p className="mt-1 text-sm text-ink">{appointment.reason}</p>
      </div>
      {appointment.email && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft/60">Email</p>
          <p className="mt-1 text-sm text-ink">{appointment.email}</p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-4">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={async () => {
              setSaving(true);
              await onUpdate(appointment.id, { status: s, adminNotes: notes });
              setSaving(false);
            }}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
              appointment.status === s
                ? "border-teal-700 bg-teal-700 text-cream"
                : "border-border-soft text-ink-soft hover:border-teal-600"
            )}
          >
            {s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Reschedule Date</label>
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Reschedule Time</label>
          <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
        </div>
        <button
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            await onUpdate(appointment.id, { preferredDate: newDate, preferredTime: newTime }, true);
            setSaving(false);
          }}
          className="rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-cream hover:bg-teal-800 disabled:opacity-50"
        >
          Save Reschedule
        </button>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Admin Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        />
        <button
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            await onUpdate(appointment.id, { status: appointment.status, adminNotes: notes });
            setSaving(false);
          }}
          className="mt-2 rounded-full border border-teal-700/30 px-4 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-50 disabled:opacity-50"
        >
          Save Notes
        </button>
      </div>
    </div>
  );
}
