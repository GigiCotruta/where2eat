import Link from "next/link";
import type { Restaurant } from "@/types";

export function WeeklyWinnerHighlight({
  winner,
  votes
}: {
  winner: Restaurant | null;
  votes: number;
}) {
  if (!winner) {
    return (
      <section className="rounded-3xl border border-dashed border-orange-300 bg-orange-50 p-6 text-center">
        <h2 className="text-2xl font-black text-ink">No weekly winner yet</h2>
        <p className="mt-2 text-sm text-slate-600">
          Be the first to vote this week and kick off the leaderboard.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex rounded-full bg-brand-500 px-4 py-2 text-sm font-bold text-white hover:bg-brand-600"
        >
          Start voting
        </Link>
      </section>
    );
  }

  return (
    <section className="rounded-3xl bg-gradient-to-r from-brand-600 to-orange-500 p-6 text-white shadow-soft">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-100">Weekly winner</p>
      <h2 className="mt-2 text-2xl font-black sm:text-3xl">{winner.name}</h2>
      <p className="mt-1 text-sm text-orange-100">
        {winner.cuisine} • {winner.walking_minutes} min walk • {winner.price_level}
      </p>
      <p className="mt-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
        {votes} vote{votes === 1 ? "" : "s"} this week
      </p>
    </section>
  );
}
