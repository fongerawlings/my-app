// All products from different pages
export const allProducts = [
  // Main page products
  {
    id: 1,
    title: "T-shirt with Tape Details",
    price: 120,
    rating: "4.5/5",
    category: "main",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Skinny Fit Jeans",
    price: 240,
    oldPrice: 260,
    discount: "-20%",
    rating: "3.5/5",
    category: "main",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Checkered Shirt",
    price: 180,
    rating: "4.5/5",
    category: "main",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Sleeve Striped T-shirt",
    price: 130,
    oldPrice: 160,
    discount: "-30%",
    rating: "4.5/5",
    category: "main",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1200&auto=format&fit=crop"
  },
  // New arrivals products
  {
    id: 5,
    title: "Floral Summer Dress",
    price: 165,
    rating: "4.8/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Minimalist Watch",
    price: 280,
    rating: "5.0/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "Leather Crossbody Bag",
    price: 195,
    rating: "4.6/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "Canvas Sneakers",
    price: 85,
    rating: "4.3/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 9,
    title: "Wool Blazer",
    price: 320,
    rating: "4.7/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 10,
    title: "Silk Scarf",
    price: 75,
    rating: "4.4/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 11,
    title: "Denim Shorts",
    price: 95,
    rating: "4.2/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 12,
    title: "Oversized Sunglasses",
    price: 145,
    rating: "4.9/5",
    category: "new-arrivals",
    isNew: true,
    image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=1200&auto=format&fit=crop"
  },
  // On sale products
  {
    id: 13,
    title: "Summer Breeze Dress",
    price: 89.99,
    oldPrice: 149.99,
    discount: "-40%",
    rating: "4.5/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 14,
    title: "Classic Denim Jacket",
    price: 79.99,
    oldPrice: 129.99,
    discount: "-38%",
    rating: "4.8/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 15,
    title: "Elegant Evening Gown",
    price: 199.99,
    oldPrice: 349.99,
    discount: "-43%",
    rating: "5.0/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 16,
    title: "Sporty Athleisure Set",
    price: 59.99,
    oldPrice: 99.99,
    discount: "-40%",
    rating: "4.2/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 17,
    title: "Vintage Leather Boots",
    price: 119.99,
    oldPrice: 189.99,
    discount: "-37%",
    rating: "4.6/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 18,
    title: "Casual Linen Shirt",
    price: 39.99,
    oldPrice: 69.99,
    discount: "-43%",
    rating: "4.3/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 19,
    title: "Designer Handbag",
    price: 149.99,
    oldPrice: 249.99,
    discount: "-40%",
    rating: "4.9/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 20,
    title: "Premium Wool Sweater",
    price: 89.99,
    oldPrice: 159.99,
    discount: "-44%",
    rating: "4.7/5",
    category: "on-sale",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop"
  }
];

export function searchProducts(query: string) {
  if (!query.trim()) {
    return [];
  }

  const lowercaseQuery = query.toLowerCase();
  
  return allProducts.filter(product => 
    product.title.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
}

export function getProductById(id: number) {
  return allProducts.find(product => product.id === id);
}

export function getProductsByCategory(category: string) {
  return allProducts.filter(product => product.category === category);
}
