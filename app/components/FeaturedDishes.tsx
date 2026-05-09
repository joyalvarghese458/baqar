"use client";

import { useState, useEffect } from "react";

const dishes = [
  {
    name: "Kannur Shawarma",
    price: "AED 10",
    description: "With Kannur cocktail combo",
    rating: "⭐ 4.8",
    icon: "🌯",
    highlight: "Popular",
  },
  {
    name: "Beef Mandi",
    price: "AED 15",
    description: "Flavorful rice with tender meat",
    rating: "⭐ 4.9",
    icon: "🍛",
    highlight: "Best Seller",
  },
  {
    name: "Chinese Biryani",
    price: "AED 18",
    description: "Aromatic and perfectly spiced",
    rating: "⭐ 4.7",
    icon: "🍚",
    highlight: "Chef's Choice",
  },
  {
    name: "Peri Peri Chicken",
    price: "AED 20",
    description: "Charcoal grilled, perfectly cooked",
    rating: "⭐ 4.9",
    icon: "🍗",
    highlight: "Spicy",
  },
  {
    name: "Arabic Shawarma",
    price: "AED 8",
    description: "Best shawarma in locality",
    rating: "⭐ 4.8",
    icon: "🥙",
    highlight: "Must Try",
  },
  {
    name: "Pepper Chicken Charcoal",
    price: "AED 22",
    description: "Tasty and perfectly cooked",
    rating: "⭐ 4.7",
    icon: "🔥",
    highlight: "Recommended",
  },
];

export default function FeaturedDishes() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("featured-dishes");
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight - 100) {
          setIsVisible(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="featured-dishes" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-orange-600 font-semibold mb-2">Our Specialties</p>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Featured Dishes
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover our most loved dishes, made with authentic recipes and fresh ingredients
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <div
              key={dish.name}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg hover-lift transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center">
                <span className="text-7xl">{dish.icon}</span>
                <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {dish.highlight}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{dish.name}</h3>
                  <span className="text-orange-600 font-bold">{dish.price}</span>
                </div>
                <p className="text-gray-600 mb-3">{dish.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 text-sm">{dish.rating}</span>
                  <button className="text-orange-600 font-semibold hover:text-orange-700 transition-colors group">
                    Order Now
                    <span className="inline-block ml-1 transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-transparent border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-600 hover:text-white transition-all duration-300 hover:scale-105">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}