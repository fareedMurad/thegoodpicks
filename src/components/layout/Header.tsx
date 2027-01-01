"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  { label: "🔥 All Deals", href: "/deals" },
  { label: "☕ Coffee Tables", href: "/category/coffee-tables" },
  { label: "🪞 Console Tables", href: "/category/console-tables" },
  { label: "🛏️ Nightstands", href: "/category/nightstands" },
  { label: "📚 Bookcases", href: "/category/bookcases" },
  { label: "💄 Vanity Tables", href: "/category/vanity-tables" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 h-16">
          <Link href="/" className="flex items-center flex-shrink-0" aria-label="TheGoodPicks — Home">
            <Image
              src="/logo.svg"
              alt="TheGoodPicks"
              width={160}
              height={36}
              priority
              className="h-9 w-auto"
            />
          </Link>

          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden sm:flex">
            <div className="relative w-full">
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Search deals, products, brands..."
                className="input-field pr-10 rounded-full" />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-600">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-brand-600 rounded-lg hover:bg-gray-50 transition-colors">
                {l.label}
              </Link>
            ))}
            <Link href="/products" className="px-3 py-2 text-sm font-semibold text-brand-600 hover:text-brand-700 rounded-lg hover:bg-brand-50 transition-colors">
              All Products →
            </Link>
          </nav>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden ml-auto p-2 rounded-lg hover:bg-gray-100">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-2">
          <form onSubmit={handleSearch} className="flex gap-2 mb-4">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Search deals..." className="input-field flex-1" />
            <button type="submit" className="btn-primary py-2 px-4">Go</button>
          </form>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-medium text-gray-700">{l.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}
