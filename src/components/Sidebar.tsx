"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname() || "/";

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact" },
    { name: "Support", href: "/support" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 p-6 glass z-30">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-cyan-400 flex items-center justify-center text-black font-bold">
          GS
        </div>
        <div>
          <h2 className="text-lg font-bold gradient-text">Gadget Store</h2>
          <p className="text-xs text-gray-300">Explore. Experience. Elevate.</p>
        </div>
      </div>

      <nav className="flex flex-col gap-3 mt-6">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={
                `px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-3 ` +
                (active
                  ? "bg-gradient-to-r from-pink-500/30 to-cyan-400/20 border-l-4 border-pink-400 text-white"
                  : "text-gray-300 hover:bg-white/5 hover:text-white")
              }
            >
              <span className="text-xs opacity-80">{active ? "●" : "○"}</span>
              {l.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 text-xs text-gray-400">
        © 2025 Gadget Store
      </div>
    </aside>
  );
}
