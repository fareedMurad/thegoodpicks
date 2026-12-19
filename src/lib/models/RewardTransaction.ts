import { Schema, model, models } from "mongoose";

const StatusHistorySchema = new Schema(
  {
    status: {
      type: String,
      enum: ["pending", "confirmed", "rejected", "payable", "paid", "reversed"],
    },
    timestamp: { type: Date, default: Date.now },
    note: { type: String },
  },
  { _id: false }
);

const RewardTransactionSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    conversionId: { type: String, required: true },
    affiliateNetwork: { type: String, required: true },
    merchantName: { type: String, required: true },
    productTitle: { type: String },
    saleAmount: { type: Number, required: true },
    commissionAmount: { type: Number, required: true },
    rewardAmount: { type: Number, required: true },
    rewardPercent: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "rejected", "payable", "paid", "reversed"],
      default: "pending",
    },
    statusHistory: [StatusHistorySchema],
  },
  { timestamps: true }
);

export default models.RewardTransaction || model("RewardTransaction", RewardTransactionSchema);
