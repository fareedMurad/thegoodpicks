import Link from "next/link";

/** Placeholder for pages not yet enabled in Phase 1 */
export default function ComingSoon() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl mb-6">🚧</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Coming Soon</h1>
      <p className="text-gray-500 max-w-sm mb-8">
        This page will be available in a future update. We&apos;re working on it!
      </p>
      <Link href="/" className="btn-primary">Back to Home</Link>
    </div>
  );
}
