import { Schema, model, models } from "mongoose";

const SubscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    firstName: { type: String },
    emailConsent: { type: Boolean, default: false },
    smsConsent: { type: Boolean, default: false },
    phoneNumber: { type: String },
    consentTimestamp: { type: Date, required: true },
    consentSource: { type: String, required: true },
    verificationToken: { type: String },
    emailVerified: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["active", "unsubscribed", "bounced", "complained"],
      default: "active",
    },
    preferences: {
      deals: { type: Boolean, default: true },
      weeklyDigest: { type: Boolean, default: true },
      promotions: { type: Boolean, default: true },
    },
    unsubscribedAt: { type: Date },
  },
  { timestamps: true }
);

export default models.Subscriber || model("Subscriber", SubscriberSchema);
