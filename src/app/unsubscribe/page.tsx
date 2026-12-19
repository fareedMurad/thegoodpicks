"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function UnsubscribeForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await fetch("/api/subscribe/unsubscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setStatus("done");
  };

  if (status === "done") return (
    <div className="text-center py-8">
      <p className="text-2xl mb-2">✅</p>
      <p className="font-semibold text-gray-900">You have been unsubscribed.</p>
      <p className="text-gray-500 text-sm mt-1">You will no longer receive marketing emails from TheGoodPicks.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
          className="input-field" required placeholder="Enter your email" />
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-primary w-full justify-center">
        {status === "loading" ? "Processing..." : "Unsubscribe"}
      </button>
      <p className="text-xs text-gray-400 text-center">You will be removed from all TheGoodPicks marketing communications.</p>
    </form>
  );
}

export default function UnsubscribePage() {
  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">Unsubscribe</h1>
      <p className="text-gray-500 text-sm text-center mb-8">Enter your email address to unsubscribe from TheGoodPicks marketing emails.</p>
      <div className="card p-6">
        <Suspense fallback={<div>Loading...</div>}><UnsubscribeForm /></Suspense>
      </div>
    </div>
  );
}
