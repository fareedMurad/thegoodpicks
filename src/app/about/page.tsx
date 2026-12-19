import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Gift, Zap, Shield } from "lucide-react";

export const metadata = { title: "About Us", description: "Learn about TheGoodPicks — your US shopping discovery and rewards platform." };

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <Image src="/logo.svg" alt="TheGoodPicks" width={220} height={48} className="h-12 w-auto" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">About TheGoodPicks</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          TheGoodPicks is a US-focused shopping discovery and rewards platform. We help consumers find genuine product deals and earn cashback rewards on eligible purchases.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {[
          { icon: <Zap className="w-6 h-6 text-brand-500" />, title: "Genuine Deals", desc: "Every product price and discount is sourced directly from approved affiliate merchant feeds. We never fabricate savings." },
          { icon: <Gift className="w-6 h-6 text-green-500" />, title: "Cashback Rewards", desc: "Earn a share of eligible affiliate commissions on qualifying purchases. Rewards are credited after the merchant confirms your transaction." },
          { icon: <Shield className="w-6 h-6 text-purple-500" />, title: "Transparent & Compliant", desc: "We clearly disclose our affiliate relationships. We comply with FTC guidelines, CAN-SPAM, and all applicable US regulations." },
          { icon: <ShoppingBag className="w-6 h-6 text-orange-500" />, title: "Shop Everywhere", desc: "We connect you to hundreds of top US retailers across electronics, home, fashion, beauty, sports, and more." },
        ].map((item) => (
          <div key={item.title} className="card p-6">
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4">{item.icon}</div>
            <h2 className="font-bold text-gray-900 mb-2">{item.title}</h2>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-3">What We Are Not</h2>
        <p className="text-gray-600 mb-4">TheGoodPicks is not a traditional store. We do not sell products, hold inventory, process payments, handle shipping, or manage returns. All purchases are completed directly on the merchant&apos;s website.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/deals" className="btn-primary">Browse Deals</Link>
          <Link href="/contact" className="btn-secondary">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
