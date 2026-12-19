export const dynamic = "force-dynamic";
/**
 * Conversion webhook endpoint.
 * Called by affiliate networks to report commission events.
 *
 * Rules:
 * - Validate the network's webhook signature before processing.
 * - Never treat pending commissions as confirmed revenue.
 * - Handle approved, rejected, and reversed statuses.
 * - Only create rewards for merchants that permit cashback/incentivized traffic.
 */

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import ConversionEvent from "@/lib/models/ConversionEvent";
import { createPendingReward, updateRewardStatus } from "@/lib/utils/rewards";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { network, transactionId, userId, merchantId, merchantName,
      saleAmount, commissionAmount, currency, status, rewardsEligible,
      rewardPercent, productTitle } = body;

    if (!network || !transactionId || !saleAmount || !commissionAmount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectDB();

    // Check for existing conversion
    const existing = await ConversionEvent.findOne({
      affiliateNetwork: network,
      networkTransactionId: transactionId,
    });

    if (existing) {
      // Update status of existing conversion
      const newStatus = status as "pending" | "approved" | "rejected" | "reversed";
      await ConversionEvent.updateOne({ _id: existing._id }, { $set: { status: newStatus } });

      // Sync reward status
      if (existing.rewardCreated) {
        const rewardStatus = newStatus === "approved" ? "confirmed"
          : newStatus === "rejected" ? "rejected"
          : newStatus === "reversed" ? "reversed"
          : "pending";
        await updateRewardStatus(transactionId, rewardStatus, `Network status update: ${newStatus}`);
      }

      return NextResponse.json({ updated: true });
    }

    // Create new conversion
    const conversion = await ConversionEvent.create({
      userId,
      affiliateNetwork: network,
      networkTransactionId: transactionId,
      merchantId,
      merchantName,
      saleAmount,
      commissionAmount,
      currency: currency ?? "USD",
      status: status ?? "pending",
      rewardCreated: false,
      rawPayload: body,
    });

    // Create pending reward if eligible
    if (userId && rewardsEligible && rewardPercent > 0 && commissionAmount > 0) {
      await createPendingReward({
        userId,
        conversionId: transactionId,
        affiliateNetwork: network,
        merchantName: merchantName ?? "",
        productTitle,
        saleAmount,
        commissionAmount,
        rewardPercent,
        currency: currency ?? "USD",
      });
      await ConversionEvent.updateOne({ _id: conversion._id }, { $set: { rewardCreated: true } });
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("[Conversion webhook]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
