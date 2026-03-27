import type { Restaurant } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function normalizeRestaurantName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
}

export function isNearDuplicateName(name: string, existing: Restaurant[]): boolean {
  const normalized = normalizeRestaurantName(name);

  return existing.some((item) => {
    const current = normalizeRestaurantName(item.name);
    return (
      current === normalized ||
      current.includes(normalized) ||
      normalized.includes(current)
    );
  });
}
