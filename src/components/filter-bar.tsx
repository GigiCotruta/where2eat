"use client";

import { DIETARY_TAGS, PRICE_LEVELS, SORT_OPTIONS } from "@/lib/constants";
import type { RestaurantFilters, SortOption } from "@/types";

interface FilterBarProps {
  filters: RestaurantFilters;
  sortBy: SortOption;
  cuisines: string[];
  onFiltersChange: (next: RestaurantFilters) => void;
  onSortChange: (next: SortOption) => void;
  onReset: () => void;
}

export function FilterBar({
  filters,
  sortBy,
  cuisines,
  onFiltersChange,
  onSortChange,
  onReset
}: FilterBarProps) {
  return (
    <section className="rounded-2xl border border-orange-100 bg-white p-4 shadow-soft lg:sticky lg:top-20">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">Filters</h2>
        <button
          onClick={onReset}
          className="text-sm font-semibold text-brand-700 hover:text-brand-800"
          type="button"
        >
          Reset
        </button>
      </div>

      <div className="space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">Cuisine</span>
          <select
            value={filters.cuisine}
            onChange={(event) =>
              onFiltersChange({ ...filters, cuisine: event.target.value })
            }
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="all">All cuisines</option>
            {cuisines.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">Price level</span>
          <select
            value={filters.price_level}
            onChange={(event) =>
              onFiltersChange({ ...filters, price_level: event.target.value as RestaurantFilters["price_level"] })
            }
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="all">Any</option>
            {PRICE_LEVELS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">
            Max walking distance: {filters.max_walking_minutes} mins
          </span>
          <input
            type="range"
            min={5}
            max={45}
            step={1}
            value={filters.max_walking_minutes}
            onChange={(event) =>
              onFiltersChange({ ...filters, max_walking_minutes: Number(event.target.value) })
            }
            className="w-full accent-brand-500"
          />
        </label>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink">Dietary tags</legend>
          <div className="flex flex-wrap gap-2">
            {DIETARY_TAGS.map((tag) => {
              const checked = filters.dietary_tags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    onFiltersChange({
                      ...filters,
                      dietary_tags: checked
                        ? filters.dietary_tags.filter((item) => item !== tag)
                        : [...filters.dietary_tags, tag]
                    });
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    checked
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

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">Sort by</span>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          >
            {SORT_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}
