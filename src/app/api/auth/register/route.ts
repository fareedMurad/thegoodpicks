export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/mongoose";
import User from "@/lib/models/User";
import { sendTransactionalEmail, buildVerificationEmail } from "@/lib/utils/email";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { email, password, firstName, lastName, marketingEmailConsent } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
    }

    await connectDB();
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const user = await User.create({
      email: email.toLowerCase(),
      passwordHash,
      firstName,
      lastName,
      role: "user",
      emailVerified: false,
      emailVerificationToken: verificationToken,
      marketingEmailConsent: marketingEmailConsent ?? false,
      consentTimestamp: new Date(),
      consentSource: "registration",
    });

    // Send verification email
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const verifyUrl = `${siteUrl}/api/auth/verify-email?token=${verificationToken}`;
    await sendTransactionalEmail({
      to: { email, name: firstName },
      subject: "Verify your TheGoodPicks account",
      htmlContent: buildVerificationEmail(firstName ?? "", verifyUrl),
    });

    return NextResponse.json({ message: "Account created. Please verify your email.", userId: String(user._id) }, { status: 201 });
  } catch (err) {
    console.error("[Register]", err);
    return NextResponse.json({ error: "Registration failed. Please try again." }, { status: 500 });
  }
}
