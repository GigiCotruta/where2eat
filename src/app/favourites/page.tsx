"use client";

import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { RestaurantCard } from "@/components/restaurant-card";
import { useAppContext } from "@/lib/app-context";

export default function FavouritesPage() {
  const {
    profile,
    restaurants,
    favourites,
    toggleVote,
    toggleFavourite,
    hasVotedThisWeek,
    getWeeklyVotes
  } = useAppContext();

  if (!profile) {
    return (
      <EmptyState
        title="Sign in to view favourites"
        description="Save go-to spots for your team and access them quickly."
        actionLabel="Sign in"
        actionHref="/signin"
      />
    );
  }

  const favouriteRestaurants = restaurants.filter((restaurant) =>
    favourites.some(
      (item) => item.user_id === profile.id && item.restaurant_id === restaurant.id
    )
  );

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-black text-ink">Your favourites</h1>
          <p className="text-sm text-slate-600">Quick access to your saved lunch picks.</p>
        </div>
        <Link
          href="/"
          className="rounded-full border border-orange-200 px-4 py-2 text-sm font-semibold text-ink hover:bg-orange-50"
        >
          Browse all
        </Link>
      </div>

      {favouriteRestaurants.length === 0 ? (
        <EmptyState
          title="No favourites yet"
          description="Tap the favourite button on any restaurant card to save it here."
          actionLabel="Explore restaurants"
          actionHref="/"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {favouriteRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              weeklyVotes={getWeeklyVotes(restaurant.id)}
              voted={hasVotedThisWeek(restaurant.id)}
              favourite
              onVote={() => toggleVote(restaurant.id)}
              onFavourite={() => toggleFavourite(restaurant.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
