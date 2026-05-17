export default function BrowseByDressStyle() {
  const dressCategories = [
    {
      title: "Casual",
      image: "/image10-removebg-preview.png",
      className: "col-span-1 row-span-1",
    },
    {
      title: "Formal",
      image: "/image12.avif",
      className: "col-span-1 row-span-1",
    },
    {
      title: "Party",
      image: "/jacket.webp",
      className: "col-span-1 md:col-span-1 row-span-1",
    },
    {
      title: "Gym",
      image: "/polo.webp",
      className: "col-span-1 row-span-1",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-20 tracking-tight animate-fade-in">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dressCategories.map((item, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-[28px] bg-white h-[280px] ${item.className} animate-slide-in hover-lift`}
              style={{animationDelay: `${index * 0.15}s`}}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/5" />

              <h2 className="absolute top-6 left-6 text-3xl font-bold text-black z-10">
                {item.title}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
