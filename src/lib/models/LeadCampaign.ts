import { Schema, model, models } from "mongoose";

const LeadCampaignSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    advertiser: { type: String, required: true },
    affiliateNetwork: { type: String },
    trackedUrl: { type: String, required: true },
    campaignType: {
      type: String,
      enum: ["free_trial", "registration", "financial", "insurance", "subscription", "other"],
      required: true,
    },
    payoutAmount: { type: Number },
    currency: { type: String, default: "USD" },
    isActive: { type: Boolean, default: false },
    requiresDisclosure: { type: String },
    geoTargets: [{ type: String }],
  },
  { timestamps: true }
);

export default models.LeadCampaign || model("LeadCampaign", LeadCampaignSchema);
