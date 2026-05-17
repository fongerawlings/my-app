'use client';

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-[#f2f0f1] overflow-hidden animate-fade-in">
      <div className="max-w-7xl mx-auto px-10 py-20 grid md:grid-cols-2 items-center gap-8">
        {/* Left Content */}
        <div className="w-full">
          <h1 className="text-6xl md:text-7xl font-black leading-none tracking-tight text-black">
            FIND CLOTHES
            <br />
            THAT MATCHES
            <br />
            YOUR STYLE
          </h1>

          <p className="mt-8 text-black text-lg max-w-xl leading-relaxed">
            Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
          </p>

          <Link href="/shop">
            <button className="mt-10 bg-black text-white px-10 py-4 rounded-full text-lg font-semibold hover:scale-105 transition">
              Shop Now
            </button>
          </Link>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16">
            <div>
              <h2 className="text-5xl font-bold">200+</h2>
              <p className="text-black mt-2">International Brands</p>
            </div>

            <div className="border-l pl-6">
              <h2 className="text-5xl font-bold">2,000+</h2>
              <p className="text-black mt-2">High-Quality Products</p>
            </div>

            <div className="border-l pl-6">
              <h2 className="text-5xl font-bold">30,000+</h2>
              <p className="text-black mt-2">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-end ml-8">
          {/* Decorative Stars */}
          <div className="absolute top-10 right-10 text-6xl font-black text-black">
            ✦
          </div>

          <div className="absolute left-10 top-1/2 text-5xl font-black text-black">
            ✦
          </div>

          <img
            src="/Rectangle 2 (1).png"
            alt="Fashion Model"
            className="rounded-3xl object-contain h-[750px] w-full max-w-3xl shadow-xl bg-transparent"
          />
        </div>
      </div>
    </section>
  );
}
