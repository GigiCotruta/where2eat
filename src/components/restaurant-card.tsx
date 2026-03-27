"use client";

import Image from "next/image";
import { formatAddedDate } from "@/lib/date";
import type { Restaurant } from "@/types";

const fallbackImage =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80";

export function RestaurantCard({
  restaurant,
  weeklyVotes,
  voted,
  favourite,
  onVote,
  onFavourite
}: {
  restaurant: Restaurant;
  weeklyVotes: number;
  voted: boolean;
  favourite: boolean;
  onVote: () => void;
  onFavourite: () => void;
}) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-soft transition hover:-translate-y-0.5">
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <Image
          src={restaurant.image_url || fallbackImage}
          alt={restaurant.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-lg font-extrabold text-ink">{restaurant.name}</h3>
          <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900">
            {restaurant.price_level}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-orange-100 px-2 py-1 font-semibold text-orange-900">
            {restaurant.cuisine}
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-1 font-semibold text-slate-700">
            {restaurant.walking_minutes} min walk
          </span>
          <span className="rounded-full bg-yellow-100 px-2 py-1 font-semibold text-yellow-900">
            {restaurant.rating.toFixed(1)} rating
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {restaurant.dietary_tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-800"
            >
              {tag}
            </span>
          ))}
        </div>

        {restaurant.notes ? <p className="text-sm text-slate-600">{restaurant.notes}</p> : null}

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{weeklyVotes} weekly votes</span>
          <span>Added {formatAddedDate(restaurant.created_at)}</span>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onVote}
            className={`flex-1 rounded-xl px-3 py-2 text-sm font-bold transition ${
              voted
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-brand-500 text-white hover:bg-brand-600"
            }`}
          >
            {voted ? "Remove vote" : "Vote this week"}
          </button>
          <button
            type="button"
            onClick={onFavourite}
            className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
              favourite
                ? "border border-rose-300 bg-rose-100 text-rose-800"
                : "border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {favourite ? "Favourited" : "Favourite"}
          </button>
        </div>
      </div>
    </article>
  );
}
