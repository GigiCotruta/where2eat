import Link from "next/link";

export function Hero() {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-orange-50 via-amber-50 to-rose-100 p-6 shadow-soft sm:p-8">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="mb-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Office social pick
          </p>
          <h1 className="text-3xl font-black leading-tight text-ink sm:text-4xl">
            Plan team lunch faster and make every vote count.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-slate-700 sm:text-base">
            Discover nearby lunch spots, vote once per week, save favourites, and spotlight the weekly winner.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/add-restaurant"
              className="rounded-full bg-brand-500 px-5 py-3 text-sm font-bold text-white hover:bg-brand-600"
            >
              Add a lunch spot
            </Link>
            <Link
              href="/weekly-winner"
              className="rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-bold text-ink hover:bg-orange-50"
            >
              View weekly winner
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/80 p-4 backdrop-blur">
          <p className="text-sm font-semibold text-slate-600">This week in one glance</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>Filter by cuisine, walking distance, price, and dietary needs.</li>
            <li>Vote is limited to one per restaurant each week per person.</li>
            <li>Favourites help your team keep a shortlist of go-to places.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
