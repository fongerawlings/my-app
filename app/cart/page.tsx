'use client';

import React, { useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import StickySearchBar from "../components/StickySearchBar";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Sticky Search Bar */}
      <StickySearchBar />
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-10 py-5 border-b">
        <div className="text-4xl font-black tracking-tight">SHOP.CO</div>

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
          <Link href="/cart" className="relative">
            <Image src="/shop-icon.svg" alt="Cart" width={24} height={24} />
          </Link>
          <Image src="/user-icon.svg" alt="Account" width={24} height={24} />
        </div>
      </header>

      {/* Cart Page Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-10">
          <h1 className="text-5xl md:text-6xl font-black mb-12 tracking-tight">
            SHOPPING CART
          </h1>

          {cart.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-2xl mb-8">Your cart is empty</p>
              <Link 
                href="/shop"
                className="inline-block bg-black text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-6 bg-gray-50 rounded-3xl p-6"
                  >
                    {/* Product Image */}
                    <div className="w-32 h-32 bg-white rounded-2xl overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-xl truncate">{item.title}</h3>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-2xl font-bold">${item.price}</span>
                        {item.oldPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            ${item.oldPrice}
                          </span>
                        )}
                        {item.discount && (
                          <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                            {item.discount}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-black hover:text-white transition text-lg"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-semibold text-xl">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-black hover:text-white transition text-lg"
                      >
                        +
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right min-w-[100px]">
                      <p className="text-2xl font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition p-2"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                ))}

                {/* Clear Cart Button */}
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-700 font-semibold text-lg"
                >
                  Clear Cart
                </button>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-3xl p-8 sticky top-24">
                  <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-lg">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">${getCartTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-semibold">Free</span>
                    </div>
                    <div className="flex justify-between text-lg">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-semibold">${(getCartTotal() * 0.1).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="border-t pt-6 mb-6">
                    <div className="flex justify-between text-2xl font-bold">
                      <span>Total</span>
                      <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
                    </div>
                  </div>

                  <button className="w-full bg-black text-white rounded-full py-4 text-lg font-semibold hover:bg-gray-800 transition mb-4">
                    Proceed to Checkout
                  </button>

                  <Link 
                    href="/shop"
                    className="block text-center text-gray-600 hover:text-black transition text-lg"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-300 mt-20">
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
