import { getCurrentWeekKey } from "@/lib/date";
import { supabase } from "@/lib/supabase/client";
import type { AddRestaurantInput, Favourite, Restaurant, Vote } from "@/types";

function getSupabaseClient() {
  if (!supabase) {
    throw new Error("Supabase environment variables are missing.");
  }

  return supabase;
}

export async function fetchRestaurantsFromSupabase(): Promise<Restaurant[]> {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from("restaurants")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Restaurant[];
}

export async function addRestaurantToSupabase(input: AddRestaurantInput): Promise<Restaurant> {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from("restaurants")
    .insert(input)
    .select("*")
    .single();

  if (error) throw error;
  return data as Restaurant;
}

export async function fetchVotesFromSupabase(): Promise<Vote[]> {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from("votes")
    .select("*")
    .eq("week_key", getCurrentWeekKey());

  if (error) throw error;
  return (data ?? []) as Vote[];
}

export async function fetchFavouritesFromSupabase(userId: string): Promise<Favourite[]> {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from("favourites")
    .select("*")
    .eq("user_id", userId);

  if (error) throw error;
  return (data ?? []) as Favourite[];
}

export async function toggleVoteInSupabase(
  userId: string,
  restaurantId: string
): Promise<{ action: "added" | "removed" }> {
  const client = getSupabaseClient();

  const weekKey = getCurrentWeekKey();
  const { data: existing, error: findError } = await client
    .from("votes")
    .select("id")
    .eq("user_id", userId)
    .eq("restaurant_id", restaurantId)
    .eq("week_key", weekKey)
    .maybeSingle();

  if (findError) throw findError;

  if (existing) {
    const { error: deleteError } = await client.from("votes").delete().eq("id", existing.id);
    if (deleteError) throw deleteError;
    return { action: "removed" };
  }

  const { error: insertError } = await client.from("votes").insert({
    user_id: userId,
    restaurant_id: restaurantId,
    week_key: weekKey
  });

  if (insertError) throw insertError;
  return { action: "added" };
}

export async function toggleFavouriteInSupabase(
  userId: string,
  restaurantId: string
): Promise<{ action: "added" | "removed" }> {
  const client = getSupabaseClient();

  const { data: existing, error: findError } = await client
    .from("favourites")
    .select("id")
    .eq("user_id", userId)
    .eq("restaurant_id", restaurantId)
    .maybeSingle();

  if (findError) throw findError;

  if (existing) {
    const { error: deleteError } = await client.from("favourites").delete().eq("id", existing.id);
    if (deleteError) throw deleteError;
    return { action: "removed" };
  }

  const { error: insertError } = await client.from("favourites").insert({
    user_id: userId,
    restaurant_id: restaurantId
  });

  if (insertError) throw insertError;
  return { action: "added" };
}
