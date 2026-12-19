import { Schema, model, models } from "mongoose";

const ConversionEventSchema = new Schema(
  {
    clickEventId: { type: String },
    userId: { type: String },
    affiliateNetwork: { type: String, required: true },
    networkTransactionId: { type: String, required: true, unique: true },
    merchantId: { type: String },
    merchantName: { type: String },
    saleAmount: { type: Number, required: true },
    commissionAmount: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "reversed"],
      default: "pending",
    },
    rewardCreated: { type: Boolean, default: false },
    rawPayload: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default models.ConversionEvent || model("ConversionEvent", ConversionEventSchema);
