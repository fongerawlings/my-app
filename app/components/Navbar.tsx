'use client';

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { getCartCount } = useCart();

  return (
    <header className="flex items-center justify-between px-10 py-5 border-b">
      <div className="text-4xl font-black tracking-tight text-black">SHOP.CO</div>

      <nav className="hidden md:flex items-center gap-8 text-black font-medium">
        <Link href="/shop">Shop</Link>
        <Link href="/on-sale">On Sale</Link>
        <Link href="/new-arrivals">New Arrivals</Link>
        <Link href="/brands">Brands</Link>
      </nav>

      <div className="flex-1 max-w-xl mx-10 hidden lg:block relative">
        <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-black">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M16.5 16.5L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search for products..."
          className="w-full bg-gray-100 rounded-full pl-14 pr-6 py-3 outline-none text-black placeholder:text-black"
        />
      </div>

      <div className="flex items-center gap-5">
        <Link 
          href="/cart"
          className="relative"
        >
          <Image src="/shop-icon.svg" alt="Cart" width={24} height={24} />
          {getCartCount() > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {getCartCount()}
            </span>
          )}
        </Link>
        <Image src="/user-icon.svg" alt="Account" width={24} height={24} />
      </div>
    </header>
  );
}
