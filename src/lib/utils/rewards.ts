/**
 * Rewards calculation utilities.
 * Rules:
 * - Never credit rewards on clicks alone — only on confirmed conversions.
 * - Never credit pending commissions as confirmed rewards.
 * - Reward percentage is configurable per merchant/campaign.
 * - Reversals and cancellations must reverse pending rewards.
 */

import { connectDB } from "@/lib/db/mongoose";
import RewardTransaction from "@/lib/models/RewardTransaction";
import RewardBalance from "@/lib/models/RewardBalance";
import { RewardStatus } from "@/types";

interface CreateRewardParams {
  userId: string;
  conversionId: string;
  affiliateNetwork: string;
  merchantName: string;
  productTitle?: string;
  saleAmount: number;
  commissionAmount: number;
  rewardPercent: number; // e.g. 50 = 50% of commission goes to user
  currency?: string;
}

export async function createPendingReward(params: CreateRewardParams): Promise<void> {
  await connectDB();

  const rewardAmount = Math.round(params.commissionAmount * (params.rewardPercent / 100) * 100) / 100;

  const transaction = await RewardTransaction.create({
    userId: params.userId,
    conversionId: params.conversionId,
    affiliateNetwork: params.affiliateNetwork,
    merchantName: params.merchantName,
    productTitle: params.productTitle,
    saleAmount: params.saleAmount,
    commissionAmount: params.commissionAmount,
    rewardAmount,
    rewardPercent: params.rewardPercent,
    currency: params.currency ?? "USD",
    status: "pending",
    statusHistory: [{ status: "pending", timestamp: new Date(), note: "Conversion reported by network" }],
  });

  // Update balance — pending only
  await RewardBalance.findOneAndUpdate(
    { userId: params.userId },
    { $inc: { pendingBalance: rewardAmount } },
    { upsert: true, new: true }
  );

  console.log(`[Rewards] Pending reward $${rewardAmount} created for user ${params.userId}, transaction ${transaction._id}`);
}

export async function updateRewardStatus(
  conversionId: string,
  newStatus: RewardStatus,
  note?: string
): Promise<void> {
  await connectDB();

  const tx = await RewardTransaction.findOne({ conversionId });
  if (!tx) {
    console.warn(`[Rewards] No transaction found for conversionId ${conversionId}`);
    return;
  }

  const oldStatus = tx.status;
  tx.status = newStatus;
  tx.statusHistory.push({ status: newStatus, timestamp: new Date(), note });
  await tx.save();

  // Adjust balances
  const delta = tx.rewardAmount;

  if (oldStatus === "pending" && newStatus === "confirmed") {
    await RewardBalance.findOneAndUpdate(
      { userId: tx.userId },
      { $inc: { pendingBalance: -delta, confirmedBalance: delta } }
    );
  } else if (oldStatus === "pending" && (newStatus === "rejected" || newStatus === "reversed")) {
    await RewardBalance.findOneAndUpdate(
      { userId: tx.userId },
      { $inc: { pendingBalance: -delta } }
    );
  } else if (oldStatus === "confirmed" && newStatus === "reversed") {
    await RewardBalance.findOneAndUpdate(
      { userId: tx.userId },
      { $inc: { confirmedBalance: -delta } }
    );
  } else if (oldStatus === "confirmed" && newStatus === "payable") {
    // No balance change — just status upgrade
  } else if (newStatus === "paid") {
    await RewardBalance.findOneAndUpdate(
      { userId: tx.userId },
      { $inc: { confirmedBalance: -delta, paidBalance: delta } }
    );
  }

  console.log(`[Rewards] Transaction ${tx._id} status: ${oldStatus} → ${newStatus}`);
}
