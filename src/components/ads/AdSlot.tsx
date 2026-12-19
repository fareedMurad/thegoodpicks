"use client";
/**
 * AdSlot — configurable advertisement placement component.
 *
 * Rules:
 * - Only show ads in placements approved by the ad network.
 * - Do not encourage users to click ads.
 * - Do not show ads on pages/placements prohibited by the network.
 * - Ad networks are PENDING until accounts are approved and tested.
 *
 * Usage: <AdSlot placement="header-banner" />
 */

type AdPlacement =
  | "header-banner"
  | "in-content"
  | "sidebar"
  | "footer-banner"
  | "product-listing";

interface Props {
  placement: AdPlacement;
  className?: string;
}

const PLACEMENT_CONFIG: Record<AdPlacement, { width: number; height: number; label: string }> = {
  "header-banner": { width: 728, height: 90, label: "728×90 Leaderboard" },
  "in-content": { width: 300, height: 250, label: "300×250 Rectangle" },
  sidebar: { width: 300, height: 600, label: "300×600 Half Page" },
  "footer-banner": { width: 728, height: 90, label: "728×90 Leaderboard" },
  "product-listing": { width: 300, height: 250, label: "300×250 Rectangle" },
};

// Set to true when an ad network is approved and scripts are configured
const ADS_ENABLED = false;

export default function AdSlot({ placement, className = "" }: Props) {
  const config = PLACEMENT_CONFIG[placement];

  // Placeholder shown until ad network is integrated and approved
  if (!ADS_ENABLED) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 border border-dashed border-gray-300 rounded-lg text-gray-400 text-xs ${className}`}
        style={{ minHeight: Math.min(config.height, 90) }}
      >
        Ad slot — {config.label} [Pending network approval]
      </div>
    );
  }

  // Google AdSense example (replace with your publisher ID when approved):
  // return (
  //   <ins
  //     className={`adsbygoogle ${className}`}
  //     style={{ display: "block", width: config.width, height: config.height }}
  //     data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
  //     data-ad-slot="XXXXXXXXXX"
  //     data-ad-format="auto"
  //   />
  // );

  return null;
}
