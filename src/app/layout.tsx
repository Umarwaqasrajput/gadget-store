import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Gadget Store",
  description: "Your World of Smart Devices",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-blue-100 to-white text-gray-900">
        <Navbar />
        <main className="min-h-screen px-6 md:px-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
