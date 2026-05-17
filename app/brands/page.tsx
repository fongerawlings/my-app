'use client';

import React, { useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import StickySearchBar from "../components/StickySearchBar";
import NewsletterForm from "../components/NewsletterForm";
import { initEmailJS } from "../lib/emailjs";

const brands = [
  {
    id: 1,
    name: "Nike",
    description: "Just Do It - Athletic footwear and apparel",
    logo: "/image10-removebg-preview.png",
    productCount: 245,
    featured: true
  },
  {
    id: 2,
    name: "Adidas",
    description: "Impossible is Nothing - Sports and lifestyle brand",
    logo: "/image6-removebg-preview.png",
    productCount: 189,
    featured: true
  },
  {
    id: 3,
    name: "Zara",
    description: "Fast fashion for the modern consumer",
    logo: "",
    productCount: 312,
    featured: true
  },
  {
    id: 4,
    name: "H&M",
    description: "Fashion and quality at the best price",
    logo: "",
    productCount: 267,
    featured: true
  },
  {
    id: 5,
    name: "Gucci",
    description: "Luxury Italian fashion brand",
    logo: "",
    productCount: 89,
    featured: false
  },
  {
    id: 6,
    name: "Prada",
    description: "Italian luxury fashion house",
    logo: "",
    productCount: 76,
    featured: false
  },
  {
    id: 7,
    name: "Levi's",
    description: "Original denim clothing since 1853",
    logo: "",
    productCount: 156,
    featured: true
  },
  {
    id: 8,
    name: "Calvin Klein",
    description: "Minimalist American fashion",
    logo: "",
    productCount: 134,
    featured: false
  },
  {
    id: 9,
    name: "Tommy Hilfiger",
    description: "Classic American cool style",
    logo: "",
    productCount: 198,
    featured: false
  },
  {
    id: 10,
    name: "Ralph Lauren",
    description: "American luxury lifestyle brand",
    logo: "",
    productCount: 167,
    featured: false
  },
  {
    id: 11,
    name: "Uniqlo",
    description: "LifeWear essentials for everyday living",
    logo: "",
    productCount: 223,
    featured: true
  },
  {
    id: 12,
    name: "Gap",
    description: "American casual fashion brand",
    logo: "",
    productCount: 145,
    featured: false
  }
];

export default function BrandsPage() {
  useEffect(() => {
    initEmailJS();
  }, []);

  const featuredBrands = brands.filter(brand => brand.featured);
  const allBrands = brands;

  return (
    <div className="min-h-screen bg-white text-black transition-colors duration-300">
      {/* Sticky Search Bar */}
      <StickySearchBar />
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-10 py-5 border-b">
        <div className="text-4xl font-black tracking-tight">SHOP.CO</div>

        <nav className="hidden md:flex items-center gap-8 text-black font-medium">
          <Link href="/">Shop</Link>
          <Link href="/on-sale">On Sale</Link>
          <Link href="/new-arrivals">New Arrivals</Link>
          <Link href="/brands" className="text-purple-500 font-bold">Brands</Link>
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
            placeholder="Search for brands..."
            className="w-full bg-gray-100 rounded-full pl-14 pr-6 py-3 outline-none text-black placeholder:text-black"
          />
        </div>

        <div className="flex items-center gap-5">
          <Link href="/cart" className="relative">
            <Image src="/shop-icon.svg" alt="Cart" width={24} height={24} />
          </Link>
          <Image src="/user-icon.svg" alt="Account" width={24} height={24} />
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-500 to-indigo-500 py-20">
        <div className="max-w-7xl mx-auto px-10 text-center">
          <h1 className="text-6xl md:text-7xl font-black leading-none tracking-tight text-white mb-6">
            BRANDS
          </h1>
          <p className="text-2xl text-white mb-8">
            Shop from your favorite designer and lifestyle brands
          </p>
          <div className="bg-white text-black px-8 py-4 rounded-full inline-block text-xl font-bold">
            {brands.length} Premium Brands
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-10">
          <h2 className="text-4xl font-bold mb-12">Featured Brands</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBrands.map((brand) => (
              <div key={brand.id} className="group cursor-pointer">
                <div className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="h-32 flex items-center justify-center mb-6">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-24 w-24 object-cover rounded-full"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{brand.name}</h3>
                  <p className="text-gray-600 mb-4">{brand.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{brand.productCount} products</span>
                    <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition">
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Brands */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-10">
          <h2 className="text-4xl font-bold mb-12">All Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {allBrands.map((brand) => (
              <div key={brand.id} className="group cursor-pointer">
                <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                  <div className="h-20 flex items-center justify-center mb-4">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-16 w-16 object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{brand.name}</h3>
                  <p className="text-sm text-gray-500">{brand.productCount} products</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-10">
          <h2 className="text-4xl font-bold mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-black text-white rounded-3xl p-8 text-center hover:scale-[1.02] transition">
              <h3 className="text-2xl font-bold mb-2">Sportswear</h3>
              <p className="text-gray-300">Nike, Adidas, Puma</p>
            </div>
            <div className="bg-gray-100 text-black rounded-3xl p-8 text-center hover:scale-[1.02] transition">
              <h3 className="text-2xl font-bold mb-2">Luxury</h3>
              <p className="text-gray-600">Gucci, Prada, Chanel</p>
            </div>
            <div className="bg-gray-100 text-black rounded-3xl p-8 text-center hover:scale-[1.02] transition">
              <h3 className="text-2xl font-bold mb-2">Casual</h3>
              <p className="text-gray-600">Gap, H&M, Uniqlo</p>
            </div>
            <div className="bg-gray-100 text-black rounded-3xl p-8 text-center hover:scale-[1.02] transition">
              <h3 className="text-2xl font-bold mb-2">Denim</h3>
              <p className="text-gray-600">Levi's, Wrangler, Lee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-black rounded-[32px] mx-10 my-20 px-10 py-14">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white text-4xl lg:text-5xl font-extrabold mb-6">
            Discover Your Favorite Brands
          </h2>
          <p className="text-gray-300 text-xl mb-8">
            Get exclusive offers and new arrivals from top brands
          </p>
          <NewsletterForm className="max-w-md mx-auto" buttonText="Subscribe" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div>
            <h1 className="text-5xl font-extrabold mb-6">SHOP.CO</h1>
            <p className="text-gray-600 leading-8 text-lg">
              We have clothes that suits your style and which you're proud to wear.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-6 tracking-[4px] uppercase">
              Company
            </h3>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li>About</li>
              <li>Features</li>
              <li>Works</li>
              <li>Career</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-6 tracking-[4px] uppercase">
              Help
            </h3>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li>Customer Support</li>
              <li>Delivery Details</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-6 tracking-[4px] uppercase">
              FAQ
            </h3>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li>Account</li>
              <li>Manage Deliveries</li>
              <li>Orders</li>
              <li>Payments</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-6 tracking-[4px] uppercase">
              Resources
            </h3>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li>Free eBooks</li>
              <li>Development Tutorial</li>
              <li>How to - Blog</li>
              <li>Youtube Playlist</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
