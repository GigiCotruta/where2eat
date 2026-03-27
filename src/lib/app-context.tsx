"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getCurrentWeekKey } from "@/lib/date";
import { mockRestaurants } from "@/lib/mock-data";
import { hasSupabaseEnv } from "@/lib/supabase/client";
import {
  addRestaurantToSupabase,
  fetchFavouritesFromSupabase,
  fetchRestaurantsFromSupabase,
  fetchVotesFromSupabase,
  toggleFavouriteInSupabase,
  toggleVoteInSupabase
} from "@/lib/supabase/repositories";
import { isNearDuplicateName } from "@/lib/utils";
import type { AddRestaurantInput, Favourite, Profile, Restaurant, Vote } from "@/types";

type ActionFeedback = {
  type: "success" | "error";
  message: string;
} | null;

interface AppContextValue {
  isLoading: boolean;
  error: string | null;
  feedback: ActionFeedback;
  profile: Profile | null;
  restaurants: Restaurant[];
  votes: Vote[];
  favourites: Favourite[];
  signIn: (email: string) => void;
  signOut: () => void;
  clearFeedback: () => void;
  addRestaurant: (input: AddRestaurantInput) => Promise<boolean>;
  toggleVote: (restaurantId: string) => Promise<void>;
  toggleFavourite: (restaurantId: string) => Promise<void>;
  isFavourite: (restaurantId: string) => boolean;
  hasVotedThisWeek: (restaurantId: string) => boolean;
  getWeeklyVotes: (restaurantId: string) => number;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const LS_RESTAURANTS = "team-lunch:restaurants";
const LS_VOTES = "team-lunch:votes";
const LS_FAVOURITES = "team-lunch:favourites";
const LS_PROFILE = "team-lunch:profile";

function createId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<ActionFeedback>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [votes, setVotes] = useState<Vote[]>([]);
  const [favourites, setFavourites] = useState<Favourite[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      try {
        setIsLoading(true);

        const profileRaw = localStorage.getItem(LS_PROFILE);
        if (profileRaw) {
          setProfile(JSON.parse(profileRaw) as Profile);
        }

        if (hasSupabaseEnv()) {
          const [restaurantsData, votesData] = await Promise.all([
            fetchRestaurantsFromSupabase(),
            fetchVotesFromSupabase()
          ]);

          if (!isMounted) return;
          setRestaurants(restaurantsData);
          setVotes(votesData);
        } else {
          const storedRestaurants = localStorage.getItem(LS_RESTAURANTS);
          const storedVotes = localStorage.getItem(LS_VOTES);
          const storedFavourites = localStorage.getItem(LS_FAVOURITES);

          setRestaurants(storedRestaurants ? JSON.parse(storedRestaurants) : mockRestaurants);
          setVotes(storedVotes ? JSON.parse(storedVotes) : []);
          setFavourites(storedFavourites ? JSON.parse(storedFavourites) : []);
        }
      } catch {
        setError("Could not load data. Please retry in a moment.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    bootstrap();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (hasSupabaseEnv()) return;
    localStorage.setItem(LS_RESTAURANTS, JSON.stringify(restaurants));
  }, [restaurants]);

  useEffect(() => {
    if (hasSupabaseEnv()) return;
    localStorage.setItem(LS_VOTES, JSON.stringify(votes));
  }, [votes]);

  useEffect(() => {
    if (hasSupabaseEnv()) return;
    localStorage.setItem(LS_FAVOURITES, JSON.stringify(favourites));
  }, [favourites]);

  const signIn = useCallback((email: string) => {
    const next: Profile = { id: createId("user"), email };
    setProfile(next);
    localStorage.setItem(LS_PROFILE, JSON.stringify(next));
    setFeedback({ type: "success", message: `Signed in as ${email}` });
  }, []);

  const signOut = useCallback(() => {
    setProfile(null);
    localStorage.removeItem(LS_PROFILE);
    setFeedback({ type: "success", message: "You are signed out." });
  }, []);

  const clearFeedback = useCallback(() => setFeedback(null), []);

  const addRestaurant = useCallback(
    async (input: AddRestaurantInput) => {
      if (isNearDuplicateName(input.name, restaurants)) {
        setFeedback({
          type: "error",
          message: "A similar restaurant already exists. Please adjust the name."
        });
        return false;
      }

      try {
        if (hasSupabaseEnv()) {
          const created = await addRestaurantToSupabase(input);
          setRestaurants((prev) => [created, ...prev]);
        } else {
          const created: Restaurant = {
            ...input,
            id: createId("rest"),
            created_at: new Date().toISOString()
          };

          setRestaurants((prev) => [created, ...prev]);
        }

        setFeedback({ type: "success", message: "Restaurant added." });
        return true;
      } catch {
        setFeedback({ type: "error", message: "Failed to save restaurant. Please retry." });
        return false;
      }
    },
    [restaurants]
  );

  const ensureSignedIn = () => {
    if (!profile) {
      setFeedback({ type: "error", message: "Please sign in to use this action." });
      throw new Error("NOT_AUTHENTICATED");
    }
  };

  const toggleVote = useCallback(
    async (restaurantId: string) => {
      try {
        ensureSignedIn();
        const weekKey = getCurrentWeekKey();
        const userId = profile!.id;

        const alreadyVoted = votes.find(
          (item) =>
            item.user_id === userId &&
            item.restaurant_id === restaurantId &&
            item.week_key === weekKey
        );

        if (hasSupabaseEnv()) {
          await toggleVoteInSupabase(userId, restaurantId);
          const refreshedVotes = await fetchVotesFromSupabase();
          setVotes(refreshedVotes);
          return;
        }

        if (alreadyVoted) {
          setVotes((prev) => prev.filter((item) => item.id !== alreadyVoted.id));
          setFeedback({ type: "success", message: "Vote removed." });
          return;
        }

        setVotes((prev) => [
          ...prev,
          {
            id: createId("vote"),
            restaurant_id: restaurantId,
            user_id: userId,
            week_key: weekKey,
            created_at: new Date().toISOString()
          }
        ]);

        setFeedback({ type: "success", message: "Vote submitted for this week." });
      } catch (err) {
        if (err instanceof Error && err.message === "NOT_AUTHENTICATED") return;
        setFeedback({ type: "error", message: "Could not update vote. Please retry." });
      }
    },
    [profile, votes]
  );

  const toggleFavourite = useCallback(
    async (restaurantId: string) => {
      try {
        ensureSignedIn();
        const userId = profile!.id;

        if (hasSupabaseEnv()) {
          await toggleFavouriteInSupabase(userId, restaurantId);
          const refreshed = await fetchFavouritesFromSupabase(userId);
          setFavourites(refreshed);
          return;
        }

        const existing = favourites.find(
          (item) => item.user_id === userId && item.restaurant_id === restaurantId
        );

        if (existing) {
          setFavourites((prev) => prev.filter((item) => item.id !== existing.id));
          setFeedback({ type: "success", message: "Removed from favourites." });
          return;
        }

        setFavourites((prev) => [
          ...prev,
          {
            id: createId("fav"),
            restaurant_id: restaurantId,
            user_id: userId,
            created_at: new Date().toISOString()
          }
        ]);

        setFeedback({ type: "success", message: "Added to favourites." });
      } catch (err) {
        if (err instanceof Error && err.message === "NOT_AUTHENTICATED") return;
        setFeedback({ type: "error", message: "Could not update favourite. Please retry." });
      }
    },
    [favourites, profile]
  );

  const isFavourite = useCallback(
    (restaurantId: string) => {
      if (!profile) return false;
      return favourites.some(
        (item) => item.restaurant_id === restaurantId && item.user_id === profile.id
      );
    },
    [favourites, profile]
  );

  const hasVotedThisWeek = useCallback(
    (restaurantId: string) => {
      if (!profile) return false;
      const weekKey = getCurrentWeekKey();
      return votes.some(
        (item) =>
          item.restaurant_id === restaurantId &&
          item.user_id === profile.id &&
          item.week_key === weekKey
      );
    },
    [profile, votes]
  );

  const getWeeklyVotes = useCallback(
    (restaurantId: string) => {
      const weekKey = getCurrentWeekKey();
      return votes.filter((item) => item.restaurant_id === restaurantId && item.week_key === weekKey)
        .length;
    },
    [votes]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      isLoading,
      error,
      feedback,
      profile,
      restaurants,
      votes,
      favourites,
      signIn,
      signOut,
      clearFeedback,
      addRestaurant,
      toggleVote,
      toggleFavourite,
      isFavourite,
      hasVotedThisWeek,
      getWeeklyVotes
    }),
    [
      addRestaurant,
      clearFeedback,
      error,
      favourites,
      feedback,
      getWeeklyVotes,
      hasVotedThisWeek,
      isFavourite,
      isLoading,
      profile,
      restaurants,
      signIn,
      signOut,
      toggleFavourite,
      toggleVote,
      votes
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
