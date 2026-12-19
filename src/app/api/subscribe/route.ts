export const dynamic = "force-dynamic";
/**
 * Email subscription API.
 * Rules:
 * - Requires explicit emailConsent: true from user action.
 * - Records consent timestamp and source.
 * - Sends verification email before activating subscription.
 * - Compliant with CAN-SPAM Act.
 */

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import Subscriber from "@/lib/models/Subscriber";
import { sendTransactionalEmail } from "@/lib/utils/email";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, firstName, emailConsent, source } = body;

    if (!email || !emailConsent) {
      return NextResponse.json({ error: "Email and explicit consent are required." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    await connectDB();

    const existing = await Subscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (existing.status === "active" && existing.emailVerified) {
        return NextResponse.json({ message: "You are already subscribed." });
      }
      // Re-subscribe
      existing.status = "active";
      existing.emailConsent = true;
      existing.consentTimestamp = new Date();
      existing.consentSource = source ?? "website";
      const token = crypto.randomBytes(32).toString("hex");
      existing.verificationToken = token;
      existing.emailVerified = false;
      await existing.save();
      await sendVerification(email, firstName ?? "", token);
      return NextResponse.json({ message: "Please check your email to verify your subscription." });
    }

    const verificationToken = crypto.randomBytes(32).toString("hex");

    await Subscriber.create({
      email: email.toLowerCase(),
      firstName,
      emailConsent: true,
      smsConsent: false,
      consentTimestamp: new Date(),
      consentSource: source ?? "website",
      verificationToken,
      emailVerified: false,
      status: "active",
      preferences: { deals: true, weeklyDigest: true, promotions: true },
    });

    await sendVerification(email, firstName ?? "", verificationToken);

    return NextResponse.json({ message: "Please check your email to verify your subscription." });
  } catch (err) {
    console.error("[Subscribe]", err);
    return NextResponse.json({ error: "Failed to subscribe. Please try again." }, { status: 500 });
  }
}

async function sendVerification(email: string, firstName: string, token: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const verifyUrl = `${siteUrl}/api/subscribe/verify?token=${token}`;
  await sendTransactionalEmail({
    to: { email, name: firstName },
    subject: "Verify your TheGoodPicks subscription",
    htmlContent: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <h2>Welcome to TheGoodPicks!</h2>
        <p>Hi ${firstName || "there"},</p>
        <p>Please confirm your email subscription by clicking the button below:</p>
        <a href="${verifyUrl}" style="background:#2563eb;color:#fff;padding:12px 24px;text-decoration:none;border-radius:6px;display:inline-block;margin:16px 0;">Verify Email</a>
        <p style="font-size:12px;color:#666;">If you did not subscribe, please ignore this email.</p>
        <hr/>
        <p style="font-size:11px;color:#999;">TheGoodPicks · <a href="${siteUrl}/unsubscribe">Unsubscribe</a></p>
      </div>
    `,
  });
}
