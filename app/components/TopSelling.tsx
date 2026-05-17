const topSellingProducts = [
  {
    id: 1,
    title: 'Vertical Striped Shirt',
    price: 212,
    oldPrice: 232,
    discount: '-20%',
    rating: '5.0/5',
    image:
      '/image9-removebg-preview.png',
  },
  {
    id: 2,
    title: 'Courage Graphic T-shirt',
    price: 145,
    rating: '4.0/5',
    image:
      '/image6-removebg-preview.png',
  },
  {
    id: 3,
    title: 'Loose Fit Bermuda Shorts',
    price: 80,
    rating: '3.0/5',
    image:
      '/image13.avif',
  },
  {
    id: 4,
    title: 'Faded Skinny Jeans',
    price: 210,
    rating: '4.5/5',
    image:
      'image4-removebg-preview.png',
  },
];

export function TopSelling() {
  return (
    <section className="py-24 bg-white dark:bg-black border-t dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-20 tracking-tight text-black dark:text-white">
          TOP SELLING
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {topSellingProducts.map((product) => (
            <div key={product.id}>
              <div className="bg-[#f2f0f1] rounded-3xl overflow-hidden p-10 h-[420px] flex items-center justify-center hover:scale-[1.02] transition duration-300">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain"
                />
              </div>

              <div className="mt-5">
                <h3 className="text-3xl font-bold tracking-tight text-black dark:text-white">{product.title}</h3>

                <div className="flex items-center gap-3 mt-3">
                  <div className="text-yellow-400 text-2xl">★★★★✦</div>
                  <span className="text-gray-600 dark:text-gray-400 text-xl">{product.rating}</span>
                </div>

                <div className="flex items-center gap-4 mt-4 flex-wrap">
                  <span className="text-4xl font-black">${product.price}</span>

                  {product.oldPrice && (
                    <span className="text-4xl text-gray-400 dark:text-gray-600 line-through font-bold">
                      ${product.oldPrice}
                    </span>
                  )}

                  {product.discount && (
                    <span className="bg-red-100 text-red-500 px-4 py-2 rounded-full font-semibold">
                      {product.discount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-20">
          <button className="border px-12 py-4 rounded-full text-lg font-semibold hover:bg-black hover:text-white transition">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
