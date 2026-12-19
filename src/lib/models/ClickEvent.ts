import { Schema, model, models } from "mongoose";

const ClickEventSchema = new Schema(
  {
    sessionId: { type: String, required: true },
    userId: { type: String },
    productId: { type: String, required: true },
    affiliateNetwork: { type: String, required: true },
    merchantId: { type: String },
    affiliateUrl: { type: String, required: true },
    referrer: { type: String },
    userAgent: { type: String },
    ipHash: { type: String }, // hashed, never store raw IP
  },
  { timestamps: true }
);

ClickEventSchema.index({ sessionId: 1 });
ClickEventSchema.index({ productId: 1 });
ClickEventSchema.index({ createdAt: -1 });

export default models.ClickEvent || model("ClickEvent", ClickEventSchema);
