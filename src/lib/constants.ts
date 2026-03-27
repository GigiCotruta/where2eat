import type { DietaryTag, PriceLevel, RestaurantFilters, SortOption } from "@/types";

export const PRICE_LEVELS: PriceLevel[] = ["$", "$$", "$$$", "$$$$"];

export const DIETARY_TAGS: DietaryTag[] = [
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Halal",
  "Dairy-Free"
];

export const SORT_OPTIONS: Array<{ label: string; value: SortOption }> = [
  { label: "Highest rated", value: "highest-rated" },
  { label: "Nearest", value: "nearest" },
  { label: "Most votes", value: "most-votes" },
  { label: "Newest added", value: "newest-added" }
];

export const DEFAULT_FILTERS: RestaurantFilters = {
  cuisine: "all",
  price_level: "all",
  max_walking_minutes: 45,
  dietary_tags: []
};
