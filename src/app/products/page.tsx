export default function ProductsPage() {
  return (
    <section className="text-center bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 min-h-screen py-10">
      <h1 className="text-4xl font-bold text-blue-700 mb-8 drop-shadow-md">
        Our Latest Gadgets
      </h1>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8 justify-center px-8">
        {/* Product 1 */}
        <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform">
          <img
            src="/pp1.jpg"
            alt="Smart Watch"
            className="w-full h-64 object-cover rounded-xl mb-3"
          />
          <h2 className="font-semibold text-lg text-blue-800">Smart Watch Z</h2>
          <p className="text-gray-700">Track fitness, calls, and more.</p>
          <p className="text-blue-600 font-bold mt-2">$89.99</p>
        </div>

        {/* Product 2 */}
        <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform">
          <img
            src="/p2.jpg"
            alt="Wireless Buds"
            className="w-full h-64 object-cover rounded-xl mb-3"
          />
          <h2 className="font-semibold text-lg text-blue-800">Wireless Buds Pro</h2>
          <p className="text-gray-700">Noise cancelling with long battery life.</p>
          <p className="text-blue-600 font-bold mt-2">$59.99</p>
        </div>

        {/* Product 3 */}
        <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform">
          <img
            src="/p3.jpg"
            alt="Power Bank"
            className="w-full h-64 object-cover rounded-xl mb-3"
          />
          <h2 className="font-semibold text-lg text-blue-800">Power Bank 20000mAh</h2>
          <p className="text-gray-700">Fast charging and portable design.</p>
          <p className="text-blue-600 font-bold mt-2">$39.99</p>
        </div>

        {/* Product 4 */}
        <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform">
          <img
            src="/p4.jpg"
            alt="Earphones"
            className="w-full h-64 object-cover rounded-xl mb-3"
          />
          <h2 className="font-semibold text-lg text-blue-800">Classic Earphones</h2>
          <p className="text-gray-700">Crisp sound with deep bass.</p>
          <p className="text-blue-600 font-bold mt-2">$24.99</p>
        </div>

        {/* Product 5 */}
        <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform">
          <img
            src="/p5.jpg"
            alt="Fast Charger"
            className="w-full h-64 object-cover rounded-xl mb-3"
          />
          <h2 className="font-semibold text-lg text-blue-800">Fast Charger 30W</h2>
          <p className="text-gray-700">Quick charge your devices safely.</p>
          <p className="text-blue-600 font-bold mt-2">$19.99</p>
        </div>

        {/* Product 6 */}
        <div className="bg-white bg-opacity-90 shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform">
          <img
            src="/p6.jpg"
            alt="Smart Lamp"
            className="w-full h-64 object-cover rounded-xl mb-3"
          />
          <h2 className="font-semibold text-lg text-blue-800">Smart LED Lamp</h2>
          <p className="text-gray-700">Adjustable colors and brightness.</p>
          <p className="text-blue-600 font-bold mt-2">$49.99</p>
        </div>
      </div>
    </section>
  );
}
