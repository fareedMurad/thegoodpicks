/**
 * Seed script — creates default categories and demo products.
 * Run via: npx tsx src/lib/utils/seed.ts
 */

import { connectDB } from "@/lib/db/mongoose";
import Category from "@/lib/models/Category";
import Product from "@/lib/models/Product";

const DEFAULT_CATEGORIES = [
  { slug: "electronics", name: "Electronics", icon: "⚡", sortOrder: 1 },
  { slug: "computers", name: "Computers & Accessories", icon: "💻", sortOrder: 2 },
  { slug: "mobile", name: "Mobile Accessories", icon: "📱", sortOrder: 3 },
  { slug: "home-garden", name: "Home & Garden", icon: "🏡", sortOrder: 4 },
  { slug: "kitchen", name: "Kitchen Products", icon: "🍳", sortOrder: 5 },
  { slug: "furniture", name: "Furniture", icon: "🛋️", sortOrder: 6 },
  { slug: "fashion", name: "Fashion", icon: "👗", sortOrder: 7 },
  { slug: "shoes", name: "Shoes", icon: "👟", sortOrder: 8 },
  { slug: "beauty", name: "Beauty & Personal Care", icon: "💄", sortOrder: 9 },
  { slug: "health", name: "Health & Lifestyle", icon: "❤️", sortOrder: 10 },
  { slug: "sports", name: "Sports & Fitness", icon: "🏋️", sortOrder: 11 },
  { slug: "toys", name: "Toys & Games", icon: "🎮", sortOrder: 12 },
  { slug: "baby", name: "Baby Products", icon: "👶", sortOrder: 13 },
  { slug: "automotive", name: "Automotive", icon: "🚗", sortOrder: 14 },
  { slug: "books", name: "Books & Subscriptions", icon: "📚", sortOrder: 15 },
  { slug: "gadgets", name: "Gadgets", icon: "🔧", sortOrder: 16 },
];

const DEMO_PRODUCTS = [
  {
    externalId: "demo-001", sourceNetwork: "manual", merchantId: "demo",
    merchantName: "Demo Store", title: "Wireless Noise-Canceling Headphones",
    description: "Premium over-ear headphones with 30-hour battery, ANC, and hi-fi audio.",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"],
    brand: "SoundPro", category: "electronics", price: 149.99, originalPrice: 229.99,
    currency: "USD", discountPercent: 35, availability: "in_stock",
    productUrl: "https://example.com/p/headphones",
    affiliateUrl: "https://example.com/p/headphones?ref=thegoodpicks",
    isFeatured: true, rewardsEligible: true, rewardPercent: 50,
    feedUpdatedAt: new Date(), status: "active",
  },
  {
    externalId: "demo-002", sourceNetwork: "manual", merchantId: "demo",
    merchantName: "Demo Store", title: "Smart Fitness Tracker Watch",
    description: "Track fitness, heart rate, sleep with this waterproof smartwatch.",
    images: ["https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600"],
    brand: "FitTech", category: "sports", price: 79.99, originalPrice: 119.99,
    currency: "USD", discountPercent: 33, availability: "in_stock",
    productUrl: "https://example.com/p/fitness-watch",
    affiliateUrl: "https://example.com/p/fitness-watch?ref=thegoodpicks",
    isFeatured: true, rewardsEligible: true, rewardPercent: 50,
    feedUpdatedAt: new Date(), status: "active",
  },
  {
    externalId: "demo-003", sourceNetwork: "manual", merchantId: "demo",
    merchantName: "Demo Store", title: "Portable Bluetooth Speaker",
    description: "360-degree sound, 20-hour battery, waterproof IPX7.",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"],
    brand: "SoundPro", category: "electronics", price: 59.99, originalPrice: 89.99,
    currency: "USD", discountPercent: 33, availability: "in_stock",
    productUrl: "https://example.com/p/speaker",
    affiliateUrl: "https://example.com/p/speaker?ref=thegoodpicks",
    isFeatured: false, rewardsEligible: true, rewardPercent: 50,
    feedUpdatedAt: new Date(), status: "active",
  },
  {
    externalId: "demo-004", sourceNetwork: "manual", merchantId: "demo",
    merchantName: "Demo Store", title: "Ergonomic Office Chair",
    description: "Lumbar support, adjustable armrests, breathable mesh back.",
    images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600"],
    brand: "ComfortSeat", category: "furniture", price: 299.99, originalPrice: 449.99,
    currency: "USD", discountPercent: 33, availability: "in_stock",
    productUrl: "https://example.com/p/office-chair",
    affiliateUrl: "https://example.com/p/office-chair?ref=thegoodpicks",
    isFeatured: true, rewardsEligible: true, rewardPercent: 50,
    feedUpdatedAt: new Date(), status: "active",
  },
  {
    externalId: "demo-005", sourceNetwork: "manual", merchantId: "demo",
    merchantName: "Demo Store", title: "Stainless Steel Air Fryer 5.8QT",
    description: "Cook crispy with 85% less oil. 8 preset functions, rapid hot air.",
    images: ["https://images.unsplash.com/photo-1648839929736-a1e22a4b0462?w=600"],
    brand: "ChefAir", category: "kitchen", price: 89.99, originalPrice: 139.99,
    currency: "USD", discountPercent: 36, availability: "in_stock",
    productUrl: "https://example.com/p/air-fryer",
    affiliateUrl: "https://example.com/p/air-fryer?ref=thegoodpicks",
    isFeatured: false, rewardsEligible: false, rewardPercent: 0,
    feedUpdatedAt: new Date(), status: "active",
  },
];

async function seed() {
  await connectDB();
  console.log("Seeding categories...");
  for (const cat of DEFAULT_CATEGORIES) {
    await Category.findOneAndUpdate({ slug: cat.slug }, { $set: { ...cat, isActive: true } }, { upsert: true });
  }
  console.log(`✓ ${DEFAULT_CATEGORIES.length} categories`);
  console.log("Seeding demo products...");
  for (const prod of DEMO_PRODUCTS) {
    await Product.findOneAndUpdate(
      { sourceNetwork: prod.sourceNetwork, externalId: prod.externalId },
      { $set: prod }, { upsert: true }
    );
  }
  console.log(`✓ ${DEMO_PRODUCTS.length} demo products`);
  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => { console.error(err); process.exit(1); });
