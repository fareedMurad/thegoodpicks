import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4" aria-label="TheGoodPicks — Home">
              <Image
                src="/logo-white.svg"
                alt="TheGoodPicks"
                width={160}
                height={36}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm text-gray-400">
              Discover the best US deals and genuine discounts across electronics, home, fashion, beauty, sports and more.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold mb-3">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/deals" className="hover:text-white transition-colors">🔥 All Deals</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/category/coffee-tables" className="hover:text-white transition-colors">Coffee Tables</Link></li>
              <li><Link href="/category/console-tables" className="hover:text-white transition-colors">Console Tables</Link></li>
              <li><Link href="/category/nightstands" className="hover:text-white transition-colors">Nightstands</Link></li>
              <li><Link href="/category/sideboards" className="hover:text-white transition-colors">Sideboards & Buffets</Link></li>
              <li><Link href="/category/storage-cabinets" className="hover:text-white transition-colors">Storage Cabinets</Link></li>
              <li><Link href="/category/bookcases" className="hover:text-white transition-colors">Bookcases</Link></li>
              <li><Link href="/category/vanity-tables" className="hover:text-white transition-colors">Vanity Tables</Link></li>
            </ul>
          </div>

          {/* Company / Legal */}
          <div>
            <h3 className="text-white font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/unsubscribe" className="hover:text-white transition-colors">Unsubscribe</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-10 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-brand-400" />
              <span className="text-white font-semibold">Get the best deals in your inbox</span>
            </div>
            <form action="/api/subscribe" method="POST" className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="input-field bg-gray-800 border-gray-700 text-white placeholder-gray-500 flex-1 md:w-64"
                required
              />
              <button type="submit" className="btn-primary text-sm py-2 px-4 whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            By subscribing, you agree to receive marketing emails from TheGoodPicks. You can unsubscribe at any time.
            See our <Link href="/privacy" className="underline hover:text-gray-300">Privacy Policy</Link>.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} TheGoodPicks. All rights reserved.</p>
          <p>United States · Prices and availability subject to change without notice.</p>
        </div>
      </div>
    </footer>
  );
}
