"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 bg-white/70 backdrop-blur-md border-b border-gray-200 z-50">
      <div className="flex items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-900">
          <span className="text-pink-600 font-extrabold">G</span>
          <span className="text-blue-500">S</span>
          <span>Gadget Store</span>
        </Link>

        <nav className="flex space-x-6">
          {["Home", "Products", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className={`font-medium ${
                pathname === `/${item.toLowerCase()}` || (item === "Home" && pathname === "/")
                  ? "text-blue-500"
                  : "text-black hover:text-blue-400"
              }`}
            >
              {item}
            </Link>
          ))}
        </nav>

        <button className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition">
          Search
        </button>
      </div>
    </header>
  );
}
