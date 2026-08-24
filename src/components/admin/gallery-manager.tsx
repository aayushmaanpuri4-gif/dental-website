"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "CLINIC_EXTERIOR",
  "RECEPTION",
  "TREATMENT_ROOM",
  "EQUIPMENT",
  "DENTIST",
  "TEAM",
  "SERVICES",
] as const;

const CATEGORY_LABELS: Record<string, string> = {
  CLINIC_EXTERIOR: "Clinic Exterior",
  RECEPTION: "Reception",
  TREATMENT_ROOM: "Treatment Room",
  EQUIPMENT: "Equipment",
  DENTIST: "Dentist",
  TEAM: "Team",
  SERVICES: "Services",
};

interface GalleryImage {
  id: string;
  url: string;
  altText: string;
  category: string;
  caption: string | null;
  isPublished: boolean;
  sortOrder: number;
}

export function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  async function load() {
    setLoading(true);
    const response = await fetch("/api/gallery?all=true");
    const payload = await response.json();
    if (payload.success) setImages(payload.data);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    load();
  }, []);

  async function togglePublished(image: GalleryImage) {
    await fetch(`/api/gallery/${image.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !image.isPublished }),
    });
    load();
  }

  async function remove(image: GalleryImage) {
    if (!confirm("Delete this photo? This cannot be undone.")) return;
    await fetch(`/api/gallery/${image.id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-ink">Gallery</h1>
          <p className="mt-1 text-sm text-ink-soft">Only published photos appear on the public gallery.</p>
        </div>
        <button
          onClick={() => setCreating((v) => !v)}
          className="flex items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-cream hover:bg-teal-800"
        >
          <Plus className="h-4 w-4" />
          Add Photo
        </button>
      </div>

      {creating && (
        <NewImageForm
          onCancel={() => setCreating(false)}
          onCreated={() => {
            setCreating(false);
            load();
          }}
        />
      )}

      {loading ? (
        <div className="mt-8 flex items-center justify-center gap-2 py-16 text-sm text-ink-soft">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading gallery…
        </div>
      ) : images.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-border-soft bg-white py-16 text-center text-sm text-ink-soft">
          No photos yet. Add the first one above.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((image) => (
            <div key={image.id} className="overflow-hidden rounded-2xl border border-border-soft bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.url} alt={image.altText} className="aspect-square w-full object-cover" />
              <div className="space-y-2 p-3">
                <p className="text-xs font-semibold text-ink-soft">{CATEGORY_LABELS[image.category] ?? image.category}</p>
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => togglePublished(image)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                      image.isPublished ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-600"
                    )}
                  >
                    {image.isPublished ? "Published" : "Draft"}
                  </button>
                  <button onClick={() => remove(image)} aria-label="Delete photo" className="text-red-500 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function NewImageForm({ onCancel, onCreated }: { onCancel: () => void; onCreated: () => void }) {
  const [url, setUrl] = useState("");
  const [altText, setAltText] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [caption, setCaption] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    setError(null);
    const response = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, altText, category, caption: caption || undefined, isPublished: false, sortOrder: 0 }),
    });
    const payload = await response.json();
    setSaving(false);
    if (!response.ok) {
      setError(payload.error ?? "Failed to add photo.");
      return;
    }
    onCreated();
  }

  return (
    <div className="mt-4 space-y-3 rounded-2xl border border-border-soft bg-white p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Image URL</label>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Alt Text (accessibility)</label>
        <input
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
          className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Caption (optional)</label>
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        />
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button
          disabled={saving || !url || !altText}
          onClick={submit}
          className="rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-cream hover:bg-teal-800 disabled:opacity-50"
        >
          Add Photo
        </button>
        <button onClick={onCancel} className="rounded-full border border-border-soft px-4 py-2 text-xs font-semibold text-ink-soft">
          Cancel
        </button>
      </div>
    </div>
  );
}
