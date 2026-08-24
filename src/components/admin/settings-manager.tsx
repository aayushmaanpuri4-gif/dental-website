"use client";

import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { CLINIC_SETTING_KEYS, type ClinicSettingKey } from "@/lib/validations/clinic-setting";

const FIELD_META: Record<ClinicSettingKey, { label: string; help?: string; multiline?: boolean }> = {
  clinicName: { label: "Clinic Name" },
  dentistName: { label: "Dentist Name", help: 'Must read exactly "Dr. Abhiney Puri".' },
  dentistExperience: { label: "Experience Line", help: 'e.g. "25+ Years of Experience"' },
  dentistPastPosition: { label: "Past Position", help: "e.g. Ex-Principal, HIDS (Himachal Institute of Dental Sciences)" },
  dentistBio: { label: "Dentist Biography", multiline: true },
  heroHeadline: { label: "Homepage Hero Headline" },
  phone: { label: "Phone Number" },
  email: { label: "Email Address" },
  address: { label: "Clinic Address", multiline: true },
  openingHours: { label: "Opening Hours", multiline: true, help: "One line per day, e.g. Mon–Sat: 10:00 AM – 7:00 PM" },
  mapEmbedUrl: { label: "Google Maps Embed URL", help: "Paste the src URL from a Google Maps 'Embed a map' share link." },
};

export function SettingsManager() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    (async () => {
      const response = await fetch("/api/clinic-settings");
      const payload = await response.json();
      if (payload.success) setValues(payload.data);
      setLoading(false);
    })();
  }, []);

  async function save() {
    setSaving(true);
    setSaved(false);
    const settings = CLINIC_SETTING_KEYS.map((key) => ({ key, value: values[key] ?? "" }));
    const response = await fetch("/api/clinic-settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings }),
    });
    setSaving(false);
    if (response.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-ink-soft">
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading settings…
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Clinic Settings</h1>
      <p className="mt-1 text-sm text-ink-soft">
        These values populate the public website. Leave a field as &ldquo;TO BE PROVIDED&rdquo; until
        confirmed — it will not be displayed publicly as real information.
      </p>

      <div className="mt-6 grid gap-5 rounded-2xl border border-border-soft bg-white p-6 sm:grid-cols-2">
        {CLINIC_SETTING_KEYS.map((key) => {
          const meta = FIELD_META[key];
          return (
            <div key={key} className={meta.multiline ? "sm:col-span-2" : ""}>
              <label className="mb-1 block text-sm font-medium text-ink">{meta.label}</label>
              {meta.multiline ? (
                <textarea
                  rows={3}
                  value={values[key] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
                  className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              ) : (
                <input
                  value={values[key] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
                  className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              )}
              {meta.help && <p className="mt-1 text-xs text-ink-soft/60">{meta.help}</p>}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          disabled={saving}
          onClick={save}
          className="flex items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teal-800 disabled:opacity-50"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          Save Settings
        </button>
        {saved && (
          <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            Saved
          </span>
        )}
      </div>
    </div>
  );
}
