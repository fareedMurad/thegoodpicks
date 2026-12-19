export const dynamic = "force-dynamic";
/**
 * Feed synchronization endpoint.
 * Protected by CRON_SECRET for automated scheduling.
 * Can also be triggered manually from the admin dashboard.
 */
import { NextRequest, NextResponse } from "next/server";
import { feedAdapters } from "@/lib/adapters";

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const networkParam = new URL(req.url).searchParams.get("network");

  const adaptersToRun = networkParam
    ? feedAdapters.filter((a) => a.networkSlug === networkParam)
    : feedAdapters;

  if (adaptersToRun.length === 0) {
    return NextResponse.json({ error: "No matching adapters" }, { status: 400 });
  }

  const results: Record<string, unknown> = {};

  for (const adapter of adaptersToRun) {
    console.log(`[Sync] Running ${adapter.networkName} adapter (status: ${adapter.status})`);
    try {
      const result = await adapter.sync();
      results[adapter.networkSlug] = result;
    } catch (err) {
      results[adapter.networkSlug] = { error: String(err) };
    }
  }

  return NextResponse.json({ synced: Object.keys(results).length, results });
}
