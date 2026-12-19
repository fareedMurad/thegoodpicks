export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import User from "@/lib/models/User";

export async function GET(req: NextRequest) {
  const token = new URL(req.url).searchParams.get("token");
  if (!token) return NextResponse.redirect(new URL("/login?error=invalid", req.url));

  await connectDB();
  const user = await User.findOne({ emailVerificationToken: token });
  if (!user) return NextResponse.redirect(new URL("/login?error=invalid-token", req.url));

  user.emailVerified = true;
  user.emailVerificationToken = undefined;
  await user.save();

  return NextResponse.redirect(new URL("/login?verified=true", req.url));
}
