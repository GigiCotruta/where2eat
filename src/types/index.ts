export type PriceLevel = "$" | "$$" | "$$$" | "$$$$";

export type DietaryTag = "Vegetarian" | "Vegan" | "Gluten-Free" | "Halal" | "Dairy-Free";

export type SortOption = "highest-rated" | "nearest" | "most-votes" | "newest-added";

export interface Profile {
  id: string;
  email: string;
  display_name?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  price_level: PriceLevel;
  walking_minutes: number;
  rating: number;
  dietary_tags: DietaryTag[];
  image_url?: string;
  notes?: string;
  created_at: string;
}

export interface Vote {
  id: string;
  restaurant_id: string;
  user_id: string;
  week_key: string;
  created_at: string;
}

export interface Favourite {
  id: string;
  restaurant_id: string;
  user_id: string;
  created_at: string;
}

export interface RestaurantFilters {
  cuisine: string;
  price_level: PriceLevel | "all";
  max_walking_minutes: number;
  dietary_tags: DietaryTag[];
}

export interface AddRestaurantInput {
  name: string;
  cuisine: string;
  price_level: PriceLevel;
  walking_minutes: number;
  rating: number;
  dietary_tags: DietaryTag[];
  image_url?: string;
  notes?: string;
}
