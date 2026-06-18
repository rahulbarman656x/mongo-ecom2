"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-xl font-semibold text-slate-900">
          Jalpaiguri Society Market
        </Link>

        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>
          <Link href="/about" className="hover:text-slate-900">
            About
          </Link>
          <Link href="/cart" className="hover:text-slate-900 inline-flex items-center gap-2">
            Cart
            {totalItems > 0 && (
              <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
                {totalItems}
              </span>
            )}
          </Link>
          <Link
            href="/checkout"
            className="rounded-full bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
          >
            Checkout
          </Link>
        </nav>
      </div>
    </header>
  );
}
