import { Schema, model, models } from "mongoose";

const FeedSyncLogSchema = new Schema(
  {
    network: { type: String, required: true },
    startedAt: { type: Date, required: true },
    finishedAt: { type: Date },
    status: {
      type: String,
      enum: ["running", "success", "partial", "failed"],
      default: "running",
    },
    productsProcessed: { type: Number, default: 0 },
    productsAdded: { type: Number, default: 0 },
    productsUpdated: { type: Number, default: 0 },
    productsDeactivated: { type: Number, default: 0 },
    errors: [{ type: String }],
  },
  { timestamps: true }
);

export default models.FeedSyncLog || model("FeedSyncLog", FeedSyncLogSchema);
