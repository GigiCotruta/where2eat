"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/lib/app-context";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/add-restaurant", label: "Add Restaurant" },
  { href: "/favourites", label: "Favourites" },
  { href: "/weekly-winner", label: "Weekly Winner" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const { profile, signOut } = useAppContext();

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="text-lg font-black tracking-tight text-ink">
          Team Lunch Planner
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-semibold transition",
                pathname === link.href
                  ? "bg-brand-500 text-white"
                  : "text-slate-700 hover:bg-orange-100"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {profile ? (
            <>
              <span className="hidden text-sm text-slate-600 sm:inline">{profile.email}</span>
              <button
                onClick={signOut}
                className="rounded-full border border-orange-200 px-3 py-2 text-sm font-semibold text-ink hover:bg-orange-50"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/signin"
              className="rounded-full bg-brand-500 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
