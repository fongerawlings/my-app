'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import FloatingSearch from "./components/FloatingSearch";
import StickySearchBar from "./components/StickySearchBar";
import { initEmailJS } from "./lib/emailjs";
import { useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import { NewArrivals } from "./components/NewArrivals";
import { TopSelling } from "./components/TopSelling";
import BrowseByDressStyle from "./components/BrowseByDressStyle";
import CustomerSection from "./components/CustomerSection";

export default function FashionLandingPage() {
  // Initialize EmailJS when component mounts
  useEffect(() => {
    initEmailJS();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Sticky Search Bar */}
      <StickySearchBar />
      
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* New Arrivals Section */}
      <NewArrivals />

      {/* Top Selling Section */}
      <TopSelling />

      {/* Browse By Dress Style Section */}
      <BrowseByDressStyle />

      {/* Customer Section & Footer */}
      <CustomerSection />
      
      {/* Floating Search Button */}
      <FloatingSearch />
    </div>
  );
}