export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import Subscriber from "@/lib/models/Subscriber";

export async function GET(req: NextRequest) {
  const token = new URL(req.url).searchParams.get("token");
  if (!token) return NextResponse.redirect(new URL("/", req.url));

  await connectDB();
  const subscriber = await Subscriber.findOne({ verificationToken: token });

  if (!subscriber) {
    return NextResponse.redirect(new URL("/?error=invalid-token", req.url));
  }

  subscriber.emailVerified = true;
  subscriber.verificationToken = undefined;
  await subscriber.save();

  return NextResponse.redirect(new URL("/?subscribed=true", req.url));
}
