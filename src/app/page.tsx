"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { FilterBar } from "@/components/filter-bar";
import { Hero } from "@/components/hero";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { RestaurantCard } from "@/components/restaurant-card";
import { WeeklyWinnerHighlight } from "@/components/weekly-winner-highlight";
import { DEFAULT_FILTERS } from "@/lib/constants";
import { useAppContext } from "@/lib/app-context";
import type { Restaurant, RestaurantFilters, SortOption } from "@/types";

function selectWeeklyWinner(restaurants: Restaurant[], getVotes: (id: string) => number): Restaurant | null {
  if (!restaurants.length) return null;

  const scored = restaurants
    .map((item) => ({
      restaurant: item,
      votes: getVotes(item.id)
    }))
    .sort((a, b) => {
      if (b.votes !== a.votes) return b.votes - a.votes;
      if (b.restaurant.rating !== a.restaurant.rating) {
        return b.restaurant.rating - a.restaurant.rating;
      }
      return a.restaurant.name.localeCompare(b.restaurant.name);
    });

  if (scored[0].votes === 0) return null;
  return scored[0].restaurant;
}

export default function HomePage() {
  const {
    isLoading,
    error,
    restaurants,
    toggleVote,
    toggleFavourite,
    isFavourite,
    hasVotedThisWeek,
    getWeeklyVotes
  } = useAppContext();

  const [filters, setFilters] = useState<RestaurantFilters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>("most-votes");

  const cuisines = useMemo(
    () => Array.from(new Set(restaurants.map((item) => item.cuisine))).sort((a, b) => a.localeCompare(b)),
    [restaurants]
  );

  const filteredRestaurants = useMemo(() => {
    const next = restaurants.filter((item) => {
      if (filters.cuisine !== "all" && item.cuisine !== filters.cuisine) return false;
      if (filters.price_level !== "all" && item.price_level !== filters.price_level) return false;
      if (item.walking_minutes > filters.max_walking_minutes) return false;
      if (filters.dietary_tags.length > 0) {
        const includesAll = filters.dietary_tags.every((tag) => item.dietary_tags.includes(tag));
        if (!includesAll) return false;
      }
      return true;
    });

    return next.sort((a, b) => {
      switch (sortBy) {
        case "highest-rated":
          return b.rating - a.rating;
        case "nearest":
          return a.walking_minutes - b.walking_minutes;
        case "most-votes":
          return getWeeklyVotes(b.id) - getWeeklyVotes(a.id);
        case "newest-added":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        default:
          return 0;
      }
    });
  }, [restaurants, filters, sortBy, getWeeklyVotes]);

  const weeklyWinner = useMemo(
    () => selectWeeklyWinner(restaurants, getWeeklyVotes),
    [restaurants, getWeeklyVotes]
  );

  const winnerVotes = weeklyWinner ? getWeeklyVotes(weeklyWinner.id) : 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Hero />
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        title="Could not load lunches"
        description="The request failed. Please refresh and retry."
        actionLabel="Retry"
        actionHref="/"
      />
    );
  }

  return (
    <div className="space-y-6">
      <Hero />
      <WeeklyWinnerHighlight winner={weeklyWinner} votes={winnerVotes} />

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterBar
          filters={filters}
          sortBy={sortBy}
          cuisines={cuisines}
          onFiltersChange={setFilters}
          onSortChange={setSortBy}
          onReset={() => {
            setFilters(DEFAULT_FILTERS);
            setSortBy("most-votes");
          }}
        />

        <section className="space-y-4">
          {!restaurants.length ? (
            <EmptyState
              title="No restaurants yet"
              description="Start your list by adding the first lunch spot for your team."
              actionLabel="Add restaurant"
              actionHref="/add-restaurant"
            />
          ) : filteredRestaurants.length === 0 ? (
            <EmptyState
              title="No matching results"
              description="Try relaxing your filters to discover more options."
              actionLabel="Reset filters"
              actionHref="/"
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  weeklyVotes={getWeeklyVotes(restaurant.id)}
                  voted={hasVotedThisWeek(restaurant.id)}
                  favourite={isFavourite(restaurant.id)}
                  onVote={() => toggleVote(restaurant.id)}
                  onFavourite={() => toggleFavourite(restaurant.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
