/**
 * LogoBrand — reusable TheGoodPicks logo component.
 * Uses the SVG logo files from /public.
 * Variants: "default" (green on white), "white" (all-white for dark backgrounds)
 */
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

interface Props {
  variant?: "default" | "white";
  size?: "sm" | "md" | "lg";
  linkToHome?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm:  { width: 130, height: 30, className: "h-7 w-auto" },
  md:  { width: 160, height: 36, className: "h-9 w-auto" },
  lg:  { width: 220, height: 48, className: "h-12 w-auto" },
};

export default function LogoBrand({
  variant = "default",
  size = "md",
  linkToHome = true,
  className = "",
}: Props) {
  const { width, height, className: sizeClass } = SIZE_MAP[size];
  const src = variant === "white" ? "/logo-white.svg" : "/logo.svg";

  const img = (
    <Image
      src={src}
      alt="TheGoodPicks"
      width={width}
      height={height}
      className={clsx(sizeClass, className)}
      priority
    />
  );

  if (linkToHome) {
    return (
      <Link href="/" aria-label="TheGoodPicks — Home" className="inline-block">
        {img}
      </Link>
    );
  }

  return img;
}
