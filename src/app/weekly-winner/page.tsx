"use client";

import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { WeeklyWinnerHighlight } from "@/components/weekly-winner-highlight";
import { useAppContext } from "@/lib/app-context";

export default function WeeklyWinnerPage() {
  const { restaurants, getWeeklyVotes } = useAppContext();

  const ranked = [...restaurants]
    .map((restaurant) => ({
      restaurant,
      votes: getWeeklyVotes(restaurant.id)
    }))
    .sort((a, b) => {
      if (b.votes !== a.votes) return b.votes - a.votes;
      if (b.restaurant.rating !== a.restaurant.rating) {
        return b.restaurant.rating - a.restaurant.rating;
      }
      return a.restaurant.name.localeCompare(b.restaurant.name);
    });

  const winner = ranked[0]?.votes > 0 ? ranked[0] : null;

  return (
    <div className="space-y-5">
      {winner ? (
        <WeeklyWinnerHighlight winner={winner.restaurant} votes={winner.votes} />
      ) : (
        <EmptyState
          title="No winner yet"
          description="Votes are still open. Encourage your team to cast their picks."
          actionLabel="Vote now"
          actionHref="/"
        />
      )}

      {ranked.length > 0 ? (
        <section className="rounded-2xl border border-orange-100 bg-white p-5 shadow-soft">
          <h2 className="text-lg font-bold text-ink">Current leaderboard</h2>
          <ul className="mt-3 space-y-2">
            {ranked.slice(0, 5).map((item, index) => (
              <li
                key={item.restaurant.id}
                className="flex items-center justify-between rounded-xl bg-orange-50 px-3 py-2 text-sm"
              >
                <span className="font-semibold text-slate-700">
                  {index + 1}. {item.restaurant.name}
                </span>
                <span className="font-bold text-brand-700">{item.votes} votes</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Link
        href="/"
        className="inline-flex rounded-full border border-orange-200 px-4 py-2 text-sm font-semibold text-ink hover:bg-orange-50"
      >
        Back to restaurants
      </Link>
    </div>
  );
}
