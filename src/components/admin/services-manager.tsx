"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, ChevronDown, ChevronUp, Loader2, ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceImage {
  id: string;
  url: string;
  altText: string;
  sortOrder: number;
}

interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  isPublished: boolean;
  sortOrder: number;
  images: ServiceImage[];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ServicesManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  async function load() {
    setLoading(true);
    const response = await fetch("/api/services?all=true");
    const payload = await response.json();
    if (payload.success) setServices(payload.data);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data fetch on mount
    load();
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-ink">Services</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Only published services appear on the public site.
          </p>
        </div>
        <button
          onClick={() => setCreating((v) => !v)}
          className="flex items-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-cream hover:bg-teal-800"
        >
          <Plus className="h-4 w-4" />
          New Service
        </button>
      </div>

      {creating && (
        <NewServiceForm
          onCancel={() => setCreating(false)}
          onCreated={() => {
            setCreating(false);
            load();
          }}
        />
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-border-soft bg-white">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-ink-soft">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading services…
          </div>
        ) : services.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-soft">No services yet. Add the first one above.</p>
        ) : (
          <ul className="divide-y divide-border-soft">
            {services.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => setExpanded((cur) => (cur === service.id ? null : service.id))}
                  className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left hover:bg-cream-deep/40"
                >
                  <div>
                    <p className="font-medium text-ink">{service.name}</p>
                    <p className="text-xs text-ink-soft">/{service.slug}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold",
                        service.isPublished ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-600"
                      )}
                    >
                      {service.isPublished ? "Published" : "Draft"}
                    </span>
                    {expanded === service.id ? (
                      <ChevronUp className="h-4 w-4 text-ink-soft" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-ink-soft" />
                    )}
                  </div>
                </button>
                {expanded === service.id && <ServiceEditor service={service} onChanged={load} />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function NewServiceForm({ onCancel, onCreated }: { onCancel: () => void; onCreated: () => void }) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    setError(null);
    const response = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, slug: slug || slugify(name), description, isPublished: false, sortOrder: 0 }),
    });
    const payload = await response.json();
    setSaving(false);
    if (!response.ok) {
      setError(payload.error ?? "Failed to create service.");
      return;
    }
    onCreated();
  }

  return (
    <div className="mt-4 space-y-3 rounded-2xl border border-border-soft bg-white p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Service Name</label>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (!slug) setSlug(slugify(e.target.value));
            }}
            className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">URL Slug</label>
          <input
            value={slug}
            onChange={(e) => setSlug(slugify(e.target.value))}
            className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        />
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button
          disabled={saving || !name || !description}
          onClick={submit}
          className="rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-cream hover:bg-teal-800 disabled:opacity-50"
        >
          Create Service
        </button>
        <button onClick={onCancel} className="rounded-full border border-border-soft px-4 py-2 text-xs font-semibold text-ink-soft">
          Cancel
        </button>
      </div>
    </div>
  );
}

function ServiceEditor({ service, onChanged }: { service: Service; onChanged: () => void }) {
  const [name, setName] = useState(service.name);
  const [description, setDescription] = useState(service.description);
  const [isPublished, setIsPublished] = useState(service.isPublished);
  const [sortOrder, setSortOrder] = useState(service.sortOrder);
  const [saving, setSaving] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  async function save() {
    setSaving(true);
    await fetch(`/api/services/${service.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description, isPublished, sortOrder }),
    });
    setSaving(false);
    onChanged();
  }

  async function remove() {
    if (!confirm(`Delete "${service.name}"? This cannot be undone.`)) return;
    await fetch(`/api/services/${service.id}`, { method: "DELETE" });
    onChanged();
  }

  async function addImage() {
    if (!imageUrl || !imageAlt) return;
    await fetch(`/api/services/${service.id}/images`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: imageUrl, altText: imageAlt, sortOrder: service.images.length }),
    });
    setImageUrl("");
    setImageAlt("");
    onChanged();
  }

  async function removeImage(imageId: string) {
    await fetch(`/api/services/${service.id}/images/${imageId}`, { method: "DELETE" });
    onChanged();
  }

  return (
    <div className="space-y-4 border-t border-border-soft bg-cream-deep/30 px-5 py-5">
      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
          Published on public site
        </label>
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-ink-soft">Sort Order</label>
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            className="w-20 rounded-lg border border-border-soft px-2 py-1.5 text-sm outline-none focus:border-teal-600"
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-soft/60">Images</p>
        <div className="flex flex-wrap gap-3">
          {service.images.map((image) => (
            <div key={image.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.url} alt={image.altText} className="h-20 w-20 rounded-lg object-cover" />
              <button
                onClick={() => removeImage(image.id)}
                className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1 text-white"
                aria-label="Remove image"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <input
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="min-w-[160px] flex-1 rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
          <input
            placeholder="Alt text"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            className="min-w-[140px] flex-1 rounded-lg border border-border-soft px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
          <button
            onClick={addImage}
            disabled={!imageUrl || !imageAlt}
            className="flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-cream hover:bg-teal-800 disabled:opacity-50"
          >
            <ImagePlus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          disabled={saving}
          onClick={save}
          className="rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold text-cream hover:bg-teal-800 disabled:opacity-50"
        >
          Save Changes
        </button>
        <button onClick={remove} className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50">
          Delete Service
        </button>
      </div>
    </div>
  );
}
