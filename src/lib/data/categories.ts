// Categories derived from actual product catalog — not generic templates
import { ICategory } from "@/types";

export const CATEGORIES: ICategory[] = [
  { slug: "coffee-tables",        name: "Coffee Tables",               icon: "☕", isActive: true, sortOrder: 1 },
  { slug: "console-tables",       name: "Console & Entryway Tables",   icon: "🪞", isActive: true, sortOrder: 2 },
  { slug: "nightstands",          name: "Nightstands & Bedside Tables",icon: "🛏️", isActive: true, sortOrder: 3 },
  { slug: "storage-cabinets",     name: "Storage Cabinets",            icon: "🚪", isActive: true, sortOrder: 4 },
  { slug: "sideboards",           name: "Sideboards & Buffets",        icon: "🗄️", isActive: true, sortOrder: 5 },
  { slug: "bookcases",            name: "Bookcases & Bookshelves",     icon: "📚", isActive: true, sortOrder: 6 },
  { slug: "vanity-tables",        name: "Vanity Tables",               icon: "💄", isActive: true, sortOrder: 7 },
  { slug: "tv-stands",            name: "TV Stands & Media Consoles",  icon: "📺", isActive: true, sortOrder: 8 },
  { slug: "side-tables",          name: "Side & End Tables",           icon: "🪑", isActive: true, sortOrder: 9 },
  { slug: "desks",                name: "Desks & Home Office",         icon: "💻", isActive: true, sortOrder: 10 },
  { slug: "dressers",             name: "Dressers & Chests",           icon: "🪟", isActive: true, sortOrder: 11 },
  { slug: "record-player-stands", name: "Record Player Stands",        icon: "🎵", isActive: true, sortOrder: 12 },
  { slug: "kids-furniture",       name: "Kids' Furniture",             icon: "🧸", isActive: true, sortOrder: 13 },
];

export function getAllCategories() { return CATEGORIES; }
export function getCategoryBySlug(slug: string) { return CATEGORIES.find((c) => c.slug === slug); }
