import { ICategory } from "@/types";

export const CATEGORIES: ICategory[] = [
  { slug: "electronics",  name: "Electronics",            icon: "⚡", isActive: true, sortOrder: 1 },
  { slug: "computers",    name: "Computers & Accessories", icon: "💻", isActive: true, sortOrder: 2 },
  { slug: "mobile",       name: "Mobile Accessories",     icon: "📱", isActive: true, sortOrder: 3 },
  { slug: "home-garden",  name: "Home & Garden",          icon: "🏡", isActive: true, sortOrder: 4 },
  { slug: "kitchen",      name: "Kitchen",                icon: "🍳", isActive: true, sortOrder: 5 },
  { slug: "furniture",    name: "Furniture",              icon: "🛋️", isActive: true, sortOrder: 6 },
  { slug: "fashion",      name: "Fashion",                icon: "👗", isActive: true, sortOrder: 7 },
  { slug: "shoes",        name: "Shoes",                  icon: "👟", isActive: true, sortOrder: 8 },
  { slug: "beauty",       name: "Beauty & Care",          icon: "💄", isActive: true, sortOrder: 9 },
  { slug: "health",       name: "Health & Lifestyle",     icon: "❤️", isActive: true, sortOrder: 10 },
  { slug: "sports",       name: "Sports & Fitness",       icon: "🏋️", isActive: true, sortOrder: 11 },
  { slug: "toys",         name: "Toys & Games",           icon: "🎮", isActive: true, sortOrder: 12 },
  { slug: "baby",         name: "Baby Products",          icon: "👶", isActive: true, sortOrder: 13 },
  { slug: "automotive",   name: "Automotive",             icon: "🚗", isActive: true, sortOrder: 14 },
  { slug: "books",        name: "Books & Subscriptions",  icon: "📚", isActive: true, sortOrder: 15 },
  { slug: "gadgets",      name: "Gadgets",                icon: "🔧", isActive: true, sortOrder: 16 },
];

export function getAllCategories() { return CATEGORIES; }
export function getCategoryBySlug(slug: string) { return CATEGORIES.find((c) => c.slug === slug); }
