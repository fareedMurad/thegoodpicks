import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    firstName: { type: String },
    lastName: { type: String },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    emailVerified: { type: Boolean, default: false },
    emailVerificationToken: { type: String },
    passwordResetToken: { type: String },
    passwordResetExpiry: { type: Date },
    favoriteProducts: [{ type: String }],
    marketingEmailConsent: { type: Boolean, default: false },
    marketingSmsConsent: { type: Boolean, default: false },
    consentTimestamp: { type: Date },
    consentSource: { type: String },
    phoneNumber: { type: String },
    deletionRequestedAt: { type: Date },
  },
  { timestamps: true }
);

export default models.User || model("User", UserSchema);
