import type { Restaurant } from "@/types";

export const mockRestaurants: Restaurant[] = [
  {
    id: "rest-1",
    name: "Garden Bowl Kitchen",
    cuisine: "Mediterranean",
    price_level: "$$",
    walking_minutes: 8,
    rating: 4.7,
    dietary_tags: ["Vegetarian", "Vegan"],
    image_url: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
    notes: "Big group tables available.",
    created_at: "2026-03-10T12:00:00.000Z"
  },
  {
    id: "rest-2",
    name: "Northside Bento",
    cuisine: "Japanese",
    price_level: "$$",
    walking_minutes: 13,
    rating: 4.5,
    dietary_tags: ["Gluten-Free"],
    image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    notes: "Fast lunch menu before 1pm.",
    created_at: "2026-03-17T12:00:00.000Z"
  },
  {
    id: "rest-3",
    name: "Taco Forge",
    cuisine: "Mexican",
    price_level: "$",
    walking_minutes: 6,
    rating: 4.3,
    dietary_tags: ["Vegetarian", "Halal"],
    image_url: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=1200&q=80",
    notes: "Street-style tacos and rice bowls.",
    created_at: "2026-03-22T12:00:00.000Z"
  },
  {
    id: "rest-4",
    name: "Pasta & Pine",
    cuisine: "Italian",
    price_level: "$$$",
    walking_minutes: 18,
    rating: 4.8,
    dietary_tags: ["Vegetarian", "Dairy-Free"],
    image_url: "",
    notes: "Great for Friday team lunches.",
    created_at: "2026-03-25T12:00:00.000Z"
  }
];
