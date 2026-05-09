"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-600 rounded-full blur-3xl animate-pulse animation-delay-200"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-32 text-center relative z-10">
        {/* Rating Badge */}
        <div
          className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-yellow-400 text-lg">★</span>
          <span className="text-white font-medium">4.4</span>
          <span className="text-gray-300 text-sm">(47 reviews)</span>
          <span className="text-green-400 text-sm ml-2">⭐ AED 1–50</span>
        </div>

        {/* Main Title */}
        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-orange-500">Baqar</span>
          <span> Grill</span>
        </h1>

        {/* Tagline */}
        <p
          className={`text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Authentic Grills • Flavorful Mandi • Best Shawarma in Sharjah
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <button className="bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-orange-700 transition-all duration-300 hover:scale-105 hover:shadow-2xl group">
            View Our Menu
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 hover:scale-105">
            Order Online
          </button>
        </div>

        {/* Features */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-3xl mx-auto transition-all duration-700 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center">
            <div className="text-orange-500 text-3xl mb-2">🍽️</div>
            <p className="text-white text-sm">Dine-in</p>
          </div>
          <div className="text-center">
            <div className="text-orange-500 text-3xl mb-2">🚗</div>
            <p className="text-white text-sm">Kerbside Pickup</p>
          </div>
          <div className="text-center">
            <div className="text-orange-500 text-3xl mb-2">📦</div>
            <p className="text-white text-sm">No-contact Delivery</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-ping"></div>
        </div>
      </div>
    </section>
  );
}