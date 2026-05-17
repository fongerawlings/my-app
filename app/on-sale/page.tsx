'use client';

import React, { useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import StickySearchBar from "../components/StickySearchBar";
import NewsletterForm from "../components/NewsletterForm";
import { initEmailJS } from "../lib/emailjs";
import { useCart } from "../context/CartContext";

const onSaleProducts = [
  {
    id: 1,
    title: "Summer Breeze Dress",
    price: 89.99,
    oldPrice: 149.99,
    discount: "-40%",
    rating: "4.5/5",
    image: "/image1-removebg-preview.png"
  },
  {
    id: 2,
    title: "Classic Denim Jacket",
    price: 79.99,
    oldPrice: 129.99,
    discount: "-38%",
    rating: "4.8/5",
    image: "/jacket.webp"
  },
  {
    id: 3,
    title: "Elegant Evening Gown",
    price: 199.99,
    oldPrice: 349.99,
    discount: "-43%",
    rating: "5.0/5",
    image: "/image2-removebg-preview.png"
  },
  {
    id: 4,
    title: "Sporty Athleisure Set",
    price: 59.99,
    oldPrice: 99.99,
    discount: "-40%",
    rating: "4.2/5",
    image: "/image3-removebg-preview (1).png"
  },
  {
    id: 5,
    title: "Vintage Leather Boots",
    price: 119.99,
    oldPrice: 189.99,
    discount: "-37%",
    rating: "4.6/5",
    image: "/image4-removebg-preview.png"
  },
  {
    id: 6,
    title: "Casual Linen Shirt",
    price: 39.99,
    oldPrice: 69.99,
    discount: "-43%",
    rating: "4.3/5",
    image: "/image6-removebg-preview.png"
  },
  {
    id: 7,
    title: "Designer Handbag",
    price: 149.99,
    oldPrice: 249.99,
    discount: "-40%",
    rating: "4.9/5",
    image: "/image7-removebg-preview.png"
  },
  {
    id: 8,
    title: "Premium Wool Sweater",
    price: 89.99,
    oldPrice: 159.99,
    discount: "-44%",
    rating: "4.7/5",
    image: "/image8-removebg-preview.png"
  }
];

export default function OnSalePage() {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = (product: any) => {
    addToCart(product);
    router.push('/cart');
  };

  useEffect(() => {
    initEmailJS();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black transition-colors duration-300">
      {/* Sticky Search Bar */}
      <StickySearchBar />
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-10 py-5 border-b">
        <div className="text-4xl font-black tracking-tight">SHOP.CO</div>

        <nav className="hidden md:flex items-center gap-8 text-black font-medium">
          <Link href="/">Shop</Link>
          <Link href="/on-sale" className="text-red-500 font-bold">On Sale</Link>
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
          <Link href="/cart" className="relative">
            <Image src="/shop-icon.svg" alt="Cart" width={24} height={24} />
          </Link>
          <Image src="/user-icon.svg" alt="Account" width={24} height={24} />
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-500 to-pink-500 py-20">
        <div className="max-w-7xl mx-auto px-10 text-center">
          <h1 className="text-6xl md:text-7xl font-black leading-none tracking-tight text-white mb-6">
            MEGA SALE
          </h1>
          <p className="text-2xl text-white mb-8">
            Up to 50% OFF on selected items
          </p>
          <div className="bg-white text-black px-8 py-4 rounded-full inline-block text-xl font-bold">
            Limited Time Offer
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-3xl font-bold">
              {onSaleProducts.length} Products On Sale
            </h2>
            <div className="flex gap-4">
              <select className="border rounded-lg px-4 py-2 text-lg">
                <option>Sort by: Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Biggest Discount</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {onSaleProducts.map((product) => (
              <div key={product.id} className="relative group">
                {/* Sale Badge */}
                <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {product.discount}
                </div>

                {/* Product Image */}
                <div className="bg-[#f2f0f1] rounded-3xl overflow-hidden p-10 h-[420px] flex items-center justify-center hover:scale-[1.02] transition duration-300 relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full object-contain"
                  />
                  
                  {/* Quick Actions */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-black hover:text-white transition">
                      Quick View
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="mt-5">
                  <h3 className="text-2xl font-bold tracking-tight">
                    {product.title}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-3 mt-3">
                    <div className="text-yellow-400 text-xl">
                      ★★★★
                    </div>
                    <span className="text-black text-lg">
                      {product.rating}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-4 mt-4 flex-wrap">
                    <span className="text-3xl font-black text-red-500">
                      ${product.price}
                    </span>
                    <span className="text-2xl text-gray-500 line-through font-bold">
                      ${product.oldPrice}
                    </span>
                    <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full font-semibold text-sm">
                      Save ${product.oldPrice - product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-black rounded-[32px] mx-10 my-20 px-10 py-14">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white text-4xl lg:text-5xl font-extrabold mb-6">
            Don't Miss Out on These Deals!
          </h2>
          <p className="text-gray-300 text-xl mb-8">
            Subscribe to get notified about flash sales and exclusive discounts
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
