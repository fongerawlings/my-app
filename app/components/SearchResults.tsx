'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  rating: string;
  category: string;
  image: string;
  isNew?: boolean;
}

interface SearchResultsProps {
  results: Product[];
  onClose: () => void;
}

export default function SearchResults({ results, onClose }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="absolute top-full left-0 right-0 bg-white border rounded-lg shadow-lg mt-2 p-4 z-50">
        <p className="text-gray-500 text-center">No products found</p>
      </div>
    );
  }

  return (
    <div className="absolute top-full left-0 right-0 bg-white border rounded-lg shadow-lg mt-2 z-50 max-h-96 overflow-y-auto">
      <div className="p-2">
        <div className="flex items-center justify-between px-2 py-1 border-b">
          <span className="text-sm text-gray-600">{results.length} products found</span>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-sm"
          >
            Close
          </button>
        </div>
        
        <div className="max-h-80 overflow-y-auto">
          {results.map((product) => (
            <Link
              key={product.id}
              href={`/${product.category}`}
              onClick={onClose}
              className="block p-3 hover:bg-gray-50 transition-colors border-b last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate">{product.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg font-bold">${product.price}</span>
                    {product.oldPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.oldPrice}
                      </span>
                    )}
                    {product.discount && (
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-semibold">
                        {product.discount}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="text-yellow-400 text-xs">
                      ★★★★
                    </div>
                    <span className="text-xs text-gray-500">{product.rating}</span>
                    {product.isNew && (
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-semibold">
                        NEW
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
