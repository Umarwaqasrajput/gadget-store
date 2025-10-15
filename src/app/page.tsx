export default function HomePage() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-5xl font-extrabold mb-4">
        Gadget Store — <span className="text-blue-500">Your World of Smart Devices</span>
      </h1>
      <p className="text-gray-700 max-w-2xl mx-auto mb-12">
        Discover the latest gadgets, wearables, and smart devices crafted for innovation and style.
      </p>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 justify-center">
        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
          <img src="/hhh.jpg" alt="Smart Watch Z" className="rounded-xl mb-4" />
          <h3 className="text-xl font-semibold">Smart Watch Z</h3>
          <p className="text-gray-600">Fitness tracking, notifications, and style — all in one.</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
          <img src="/h2.jpg" alt="Wireless Buds Pro" className="rounded-xl mb-4" />
          <h3 className="text-xl font-semibold">Wireless Buds Pro</h3>
          <p className="text-gray-600">Noise-cancelling with long-lasting battery life.</p>
        </div>
      </div>
    </section>
  );
}
