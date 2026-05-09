"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-3">
              <span className="text-orange-500">Baqar</span>
              <span> Grill</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Authentic grills and flavorful mandi in Sharjah since years.
            </p>
            <div className="flex gap-3 mt-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                📘
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                📷
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                🐦
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/" className="hover:text-orange-500 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/menu" className="hover:text-orange-500 transition">
                  Menu
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-orange-500 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/reviews" className="hover:text-orange-500 transition">
                  Reviews
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-orange-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Contact</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📞 058 166 5504 (Al Qasimiah)</li>
              <li>📞 050 341 8344 (Mahattah)</li>
              <li>📍 Sharjah, United Arab Emirates</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Opening Hours</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>🕒 Al Qasimiah: Closes 2:30 AM</li>
              <li>🕒 Mahattah: Closes 12 AM</li>
              <li>🍽️ Dine-in Available</li>
              <li>🚚 Delivery Available</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; 2024 Baqar Grill. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}