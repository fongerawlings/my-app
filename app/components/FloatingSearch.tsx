'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function FloatingSearch() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Floating Search Button */}
      <div
        className={`fixed right-6 top-1/2 -translate-y-1/2 z-50 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
        }`}
      >
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className={`bg-black text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
            isSearchOpen ? 'rotate-45 scale-110 bg-gray-800' : 'hover:bg-gray-800'
          }`}
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={`transition-all duration-300 ${isSearchOpen ? 'rotate-45' : 'rotate-0'}`}
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M16.5 16.5L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Search Modal */}
      <div
        className={`fixed inset-0 z-50 flex items-start justify-center pt-20 transition-all duration-300 ${
          isSearchOpen 
            ? 'opacity-100 visible bg-black/50' 
            : 'opacity-0 invisible bg-transparent pointer-events-none'
        }`}
        onClick={() => setIsSearchOpen(false)}
      >
        <div
          className={`bg-white rounded-3xl p-8 w-full max-w-2xl mx-4 shadow-2xl transition-all duration-300 transform ${
            isSearchOpen 
              ? 'scale-100 translate-y-0 opacity-100' 
              : 'scale-95 translate-y-4 opacity-0'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Search Products</h2>
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-gray-500 hover:text-black transition-all duration-200 hover:rotate-90"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSearch} className="relative">
            <div className="flex items-center bg-gray-100 rounded-full px-6 py-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400 mr-3">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M16.5 16.5L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Search for products, brands, and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none flex-1 text-lg"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="mt-4 w-full bg-black text-white py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition"
            >
              Search
            </button>
          </form>

          {/* Quick Search Suggestions */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
              {['Summer Dress', 'Nike Shoes', 'Leather Jacket', 'Denim Jeans', 'Handbags'].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition transform hover:scale-105"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
