"use client";
import { useState } from "react";
import { Mail } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "homepage-newsletter", emailConsent: true }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage("Thanks! Please check your email to verify your subscription.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-brand-700 rounded-2xl p-8 text-white text-center">
      <Mail className="w-10 h-10 text-brand-200 mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-2">Never Miss a Deal</h2>
      <p className="text-brand-200 mb-6 max-w-md mx-auto">
        Get the best US deals and product recommendations delivered to your inbox.
        No spam — only deals you&apos;ll love.
      </p>
      {status === "success" ? (
        <p className="bg-green-500 text-white px-6 py-3 rounded-xl inline-block font-semibold">{message}</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 px-4 py-3 rounded-xl text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-xl transition-colors disabled:opacity-60"
          >
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      )}
      {status === "error" && <p className="text-red-300 mt-3 text-sm">{message}</p>}
      <p className="text-xs text-brand-300 mt-4">
        By subscribing you consent to receive marketing emails. Unsubscribe anytime.
      </p>
    </div>
  );
}
