import { Schema, model, models } from "mongoose";

const RewardBalanceSchema = new Schema(
  {
    userId: { type: String, required: true, unique: true },
    pendingBalance: { type: Number, default: 0 },
    confirmedBalance: { type: Number, default: 0 },
    paidBalance: { type: Number, default: 0 },
    currency: { type: String, default: "USD" },
  },
  { timestamps: true }
);

export default models.RewardBalance || model("RewardBalance", RewardBalanceSchema);
