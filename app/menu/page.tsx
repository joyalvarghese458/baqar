"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const menuData = {
  burgers: {
    title: "Special Charcoal Burgers",
    icon: "🍔",
    items: [
      { name: "Normal Chicken (Charcoal)", prices: [14, 22, 38], sizes: ["Regular", "Medium", "Large"] },
      { name: "Alham Chicken (Charcoal)", prices: [14, 22, 38], sizes: ["Regular", "Medium", "Large"] },
      { name: "Tandoori Chicken (Charcoal)", prices: [14, 22, 38], sizes: ["Regular", "Medium", "Large"] },
      { name: "Green Chili (Charcoal)", prices: [14, 22, 38], sizes: ["Regular", "Medium", "Large"] },
      { name: "Pepper Chicken (Charcoal)", prices: [14, 22, 38], sizes: ["Regular", "Medium", "Large"] },
    ],
  },
  shawarma: {
    title: "Charcoal Shawarma",
    icon: "🌯",
    items: [
      { name: "Honey Chole (Charcoal)", prices: [15, 23, 42], sizes: ["Regular", "Medium", "Large"] },
      { name: "Peppur Jujly Chicken (Charcoal)", prices: [15, 23, 42], sizes: ["Regular", "Medium", "Large"] },
      { name: "Pepper Gravy Chilli (Charcoal)", prices: [15, 23, 42], sizes: ["Regular", "Medium", "Large"] },
      { name: "Paneer Roll (Charcoal)", prices: [15, 23, 42], sizes: ["Regular", "Medium", "Large"] },
      { name: "Sri Yajy Chiken (Charcoal)", prices: [15, 23, 42], sizes: ["Regular", "Medium", "Large"] },
      { name: "Mixed Chicken (Charcoal)", prices: [15, 23, 42], sizes: ["Regular", "Medium", "Large"] },
    ],
  },
  rolls: {
    title: "Rolls & More",
    icon: "🌯",
    items: [
      { name: "Takka Roll", price: 7.1 },
      { name: "Roll", price: 6.0 },
      { name: "Panjer Roll", price: 7.0 },
      { name: "Egg Burgi Roll", price: 5.0 },
      { name: "Cheese Shawarma", price: 7.0 },
      { name: "Paneer Shakshuka", price: 12.0 },
      { name: "Kanpur Shakshuka", price: 10.0 },
    ],
  },
  biryani: {
    title: "Freddolls Biryani & Dhakan",
    icon: "🍛",
    items: [
      { name: "Chicken Biryani", price: 15, popular: true },
      { name: "Fish Biryani", price: 15 },
      { name: "Mutton Biryani", price: 18, popular: true },
      { name: "Vegetable Biryani", price: 12 },
      { name: "Paneer Biryani", price: 15 },
      { name: "Prawn Biryani", price: 20 },
      { name: "Egg Biryani", price: 12 },
    ],
  },
  special: {
    title: "Special Items",
    icon: "🔥",
    items: [
      { name: "Chicken Tikka", price: 6 },
      { name: "Kachi Samosa (Pcs)", price: 5.8 },
      { name: "Fish Shakshuka", price: 12 },
      { name: "Fried Shawarma", price: 8 },
      { name: "Cut Shawarma", price: 7 },
    ],
  },
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("burgers");

  const categories = [
    { id: "burgers", name: "Burgers", icon: "🍔" },
    { id: "shawarma", name: "Shawarma", icon: "🌯" },
    { id: "rolls", name: "Rolls", icon: "🌮" },
    { id: "biryani", name: "Biryani", icon: "🍛" },
    { id: "special", name: "Special", icon: "⭐" },
  ];

  const currentMenu = menuData[activeCategory as keyof typeof menuData];

  return (
    <>
      <Header />
      <main className="pt-24 pb-12 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
              Our <span className="text-orange-600">Menu</span>
            </h1>
            <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our delicious charcoal grills, shawarmas, and biryanis made with authentic recipes
            </p>
          </div>

          {/* Category Tabs - Horizontal Scroll on Mobile */}
          <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-3 mb-12 overflow-x-auto pb-4 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 md:px-6 py-2.5 md:py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-orange-600 text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-orange-100"
                }`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Menu Content */}
          <div className="animate-fadeUp">
            <div className="text-center mb-8">
              <span className="text-5xl">{currentMenu.icon}</span>
              <h2 className="text-3xl font-bold text-gray-800 mt-2">{currentMenu.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentMenu.items.map((item: any, idx: number) => {
                const isPopular = item.popular;

                // For items with size variants (burgers, shawarma)
                if (item.prices) {
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                    >
                      <h3 className="text-xl font-bold text-gray-800 mb-4">{item.name}</h3>
                      <div className="space-y-3">
                        {item.sizes.map((size: string, i: number) => (
                          <div key={size} className="flex justify-between items-center pb-2 border-b border-gray-100">
                            <span className="text-gray-600">{size}</span>
                            <span className="font-bold text-orange-600 text-lg">AED {item.prices[i]}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                // For single price items (rolls, biryani, special)
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative"
                  >
                    {isPopular && (
                      <span className="absolute top-3 right-3 bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">
                        🔥 Popular
                      </span>
                    )}
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                      <span className="font-bold text-orange-600 text-xl">AED {item.price}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Delivery Info */}
          <div className="mt-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white text-center">
            <h3 className="text-2xl font-bold mb-2">🍽️ FREE HOME DELIVERY</h3>
            <p className="mb-3">All party orders accepted</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <span className="bg-white/20 px-4 py-2 rounded-full">📞 058 166 5504</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">📞 050 341 8344</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">📞 055 252 7563</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">📞 050 507 2428</span>
            </div>
            <p className="text-sm opacity-90 mt-4">Order on: smiles | talabat</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}