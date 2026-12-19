import mongoose, { Schema, model, models } from "mongoose";

const ProductSchema = new Schema(
  {
    externalId: { type: String, required: true },
    sourceNetwork: {
      type: String,
      enum: ["cj", "awin", "rakuten", "impact", "direct", "manual"],
      required: true,
    },
    merchantId: { type: String, required: true },
    merchantName: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    images: [{ type: String }],
    brand: { type: String, default: "" },
    category: { type: String, required: true },
    subcategory: { type: String },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    currency: { type: String, default: "USD" },
    discountPercent: { type: Number },
    availability: {
      type: String,
      enum: ["in_stock", "out_of_stock", "limited", "unknown"],
      default: "unknown",
    },
    productUrl: { type: String, required: true },
    affiliateUrl: { type: String, required: true },
    specifications: { type: Map, of: String },
    rating: { type: Number, min: 0, max: 5 },
    reviewCount: { type: Number },
    tags: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    isHidden: { type: Boolean, default: false },
    rewardsEligible: { type: Boolean, default: false },
    rewardPercent: { type: Number, default: 0 },
    commissionPercent: { type: Number },
    feedUpdatedAt: { type: Date, required: true },
    lastCheckedAt: { type: Date },
    status: {
      type: String,
      enum: ["active", "expired", "deleted", "out_of_stock"],
      default: "active",
    },
  },
  { timestamps: true }
);

ProductSchema.index({ sourceNetwork: 1, externalId: 1 }, { unique: true });
ProductSchema.index({ category: 1, status: 1 });
ProductSchema.index({ status: 1, isFeatured: -1, price: 1 });
ProductSchema.index({ title: "text", description: "text", brand: "text", merchantName: "text" });

export default models.Product || model("Product", ProductSchema);
