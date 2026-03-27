"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { DIETARY_TAGS, PRICE_LEVELS } from "@/lib/constants";
import { useAppContext } from "@/lib/app-context";
import type { AddRestaurantInput, DietaryTag, PriceLevel } from "@/types";

const initialState: AddRestaurantInput = {
  name: "",
  cuisine: "",
  price_level: "$$",
  walking_minutes: 10,
  rating: 4,
  dietary_tags: [],
  image_url: "",
  notes: ""
};

export default function AddRestaurantPage() {
  const router = useRouter();
  const { addRestaurant } = useAppContext();
  const [form, setForm] = useState<AddRestaurantInput>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.cuisine.trim()) {
      setError("Name and cuisine are required.");
      return;
    }

    if (form.walking_minutes < 1 || form.walking_minutes > 90) {
      setError("Walking distance must be between 1 and 90 minutes.");
      return;
    }

    if (form.rating < 1 || form.rating > 5) {
      setError("Rating must be between 1.0 and 5.0.");
      return;
    }

    setSubmitting(true);
    const ok = await addRestaurant({
      ...form,
      name: form.name.trim(),
      cuisine: form.cuisine.trim(),
      notes: form.notes?.trim() || undefined,
      image_url: form.image_url?.trim() || undefined
    });
    setSubmitting(false);

    if (ok) {
      router.push("/");
    }
  }

  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-orange-100 bg-white p-6 shadow-soft">
      <h1 className="text-2xl font-black text-ink">Add a restaurant</h1>
      <p className="mt-1 text-sm text-slate-600">
        Share a lunch spot with your team. Keep details short and useful.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="mb-1 block text-sm font-medium text-ink">Restaurant name *</span>
            <input
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              placeholder="Sunset Ramen"
              required
            />
          </label>

          <label>
            <span className="mb-1 block text-sm font-medium text-ink">Cuisine *</span>
            <input
              value={form.cuisine}
              onChange={(event) => setForm((prev) => ({ ...prev, cuisine: event.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              placeholder="Japanese"
              required
            />
          </label>

          <label>
            <span className="mb-1 block text-sm font-medium text-ink">Price level</span>
            <select
              value={form.price_level}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, price_level: event.target.value as PriceLevel }))
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              {PRICE_LEVELS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="mb-1 block text-sm font-medium text-ink">Walking distance (minutes)</span>
            <input
              type="number"
              value={form.walking_minutes}
              min={1}
              max={90}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, walking_minutes: Number(event.target.value) }))
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>

          <label>
            <span className="mb-1 block text-sm font-medium text-ink">Rating (1.0 to 5.0)</span>
            <input
              type="number"
              step={0.1}
              value={form.rating}
              min={1}
              max={5}
              onChange={(event) => setForm((prev) => ({ ...prev, rating: Number(event.target.value) }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>

          <label className="sm:col-span-2">
            <span className="mb-1 block text-sm font-medium text-ink">Image URL</span>
            <input
              type="url"
              value={form.image_url}
              onChange={(event) => setForm((prev) => ({ ...prev, image_url: event.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              placeholder="https://..."
            />
          </label>

          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-medium text-ink">Dietary tags</legend>
            <div className="flex flex-wrap gap-2">
              {DIETARY_TAGS.map((tag) => {
                const selected = form.dietary_tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        dietary_tags: selected
                          ? prev.dietary_tags.filter((item) => item !== tag)
                          : [...prev.dietary_tags, tag as DietaryTag]
                      }))
                    }
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      selected
                        ? "bg-brand-500 text-white"
                        : "border border-slate-200 text-slate-600 hover:bg-orange-50"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="sm:col-span-2">
            <span className="mb-1 block text-sm font-medium text-ink">Notes (optional)</span>
            <textarea
              value={form.notes}
              onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
              className="min-h-24 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              placeholder="Best for large groups..."
            />
          </label>
        </div>

        {error ? <p className="text-sm font-medium text-rose-700">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-600 disabled:opacity-60"
        >
          {submitting ? "Saving..." : "Save restaurant"}
        </button>
      </form>
    </section>
  );
}
