"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/lib/app-context";

export default function SignInPage() {
  const router = useRouter();
  const { profile, signIn } = useAppContext();
  const [email, setEmail] = useState(profile?.email ?? "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const nextEmail = email.trim();
    if (!nextEmail || !nextEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    signIn(nextEmail);
    router.push("/");
  }

  return (
    <section className="mx-auto max-w-md rounded-3xl border border-orange-100 bg-white p-6 shadow-soft">
      <h1 className="text-2xl font-black text-ink">Sign in</h1>
      <p className="mt-1 text-sm text-slate-600">Use email sign-in for quick internal access.</p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">Email address</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            placeholder="you@company.com"
            required
          />
        </label>

        {error ? <p className="text-sm font-medium text-rose-700">{error}</p> : null}

        <button
          type="submit"
          className="w-full rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-600"
        >
          Continue
        </button>
      </form>

      <p className="mt-4 text-xs text-slate-500">
        TODO: Replace mock sign-in with Supabase Auth magic-link flow when auth setup is ready.
      </p>
    </section>
  );
}
