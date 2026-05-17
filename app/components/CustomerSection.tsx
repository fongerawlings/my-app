import NewsletterForm from "./NewsletterForm";

export default function CustomerSection() {
  const testimonials = [
    {
      name: 'Sarah M.',
      review:
        'I\'m blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I\'ve bought has exceeded my expectations.',
    },
    {
      name: 'Alex K.',
      review:
        'Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable.',
    },
    {
      name: 'James L.',
      review:
        'As someone who\'s always on the lookout for unique fashion pieces, I\'m thrilled to have stumbled upon Shop.co. The selection is both diverse and trendy.',
    },
  ]

  return (
    <section className="bg-[#f5f5f5] pt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold uppercase animate-fade-in">
            Our Happy Customers
          </h1>

          <div className="flex gap-6 text-4xl font-light">
            <button>←</button>
            <button>→</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-[24px] p-8 animate-fade-in hover-lift"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="text-[#f5b301] text-3xl mb-5">
                ★★★★★
              </div>

              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-2xl font-bold">{item.name}</h3>
                <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                  ✓
                </span>
              </div>

              <p className="text-gray-600 text-lg leading-8">
                "{item.review}"
              </p>
            </div>
          ))}
        </div>

        <div className="bg-black rounded-[32px] mt-24 px-10 py-14 flex flex-col lg:flex-row items-center justify-between gap-10">
          <h2 className="text-white text-4xl lg:text-5xl font-extrabold max-w-xl uppercase leading-tight">
            Stay Upto Date About Our Latest Offers
          </h2>

          <NewsletterForm 
            className="w-full lg:w-[420px]"
            buttonText="Subscribe to Newsletter"
          />
        </div>
      </div>

      <footer className="mt-24 border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div>
            <h1 className="text-5xl font-extrabold mb-6">SHOP.CO</h1>
            <p className="text-gray-600 leading-8 text-lg">
              We have clothes that suits your style and which you're proud to wear.
            </p>

            <div className="flex gap-4 mt-8 text-xl">
              <div className="w-10 h-10 rounded-full border flex items-center justify-center">
                𝕏
              </div>
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                f
              </div>
              <div className="w-10 h-10 rounded-full border flex items-center justify-center">
                ◎
              </div>
              <div className="w-10 h-10 rounded-full border flex items-center justify-center">
                ⦿
              </div>
            </div>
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

        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-8 border-t border-gray-300 flex flex-col lg:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-lg">
            Shop.co © 2000-2023, All Rights Reserved
          </p>

          <div className="flex gap-4 flex-wrap">
            <div className="bg-white border rounded-lg px-4 py-2 font-bold">
              VISA
            </div>
            <div className="bg-white border rounded-lg px-4 py-2 font-bold">
              Mastercard
            </div>
            <div className="bg-white border rounded-lg px-4 py-2 font-bold">
              PayPal
            </div>
            <div className="bg-white border rounded-lg px-4 py-2 font-bold">
              Apple Pay
            </div>
            <div className="bg-white border rounded-lg px-4 py-2 font-bold">
              G Pay
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}
