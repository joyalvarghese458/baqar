"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Image from "next/image";

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const branches = [
    { name: "Al Qasimiah", phone: "058 166 5504", rating: "4.4", address: "Al Habtoor Tower - Al Nad - Hay Al Qasimiah - Sharjah" },
    { name: "Mahattah", phone: "050 341 8344", rating: "3.8", address: "Al Mahatta - Hay Al Qasimiah - Sharjah" },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section with Background Image */}
        <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: "url('/images/hero-bg.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          
          {/* Fallback if no image */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 -z-10"></div>

          <div className="relative z-10 text-center text-white px-4">
            <h1 
              className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-4 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              About <span className="text-orange-500">Baqar Grill</span>
            </h1>
            <div 
              className={`w-24 h-1 bg-orange-500 mx-auto mb-6 transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
              }`}
            ></div>
            <p 
              className={`text-lg md:text-xl max-w-2xl mx-auto transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              Authentic Flavors • Charity Driven • Quality First
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
              >
                <p className="text-orange-600 font-semibold mb-2">Our Story</p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Serving Sharjah's Best Grills Since Years
                </h2>
                <div className="w-20 h-1 bg-orange-600 mb-6"></div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Baqar Grill started with a simple vision - to bring authentic, flavorful grills and 
                  mandi to the people of Sharjah at affordable prices. What began as a small eatery 
                  has now grown into two beloved locations across Al Qasimiah and Mahattah.
                </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Our secret lies in our traditional recipes, charcoal cooking technique, and the 
                  use of pure ghee and fresh ingredients. Every dish is prepared with passion and 
                  served with a smile.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We're proud to be a hidden gem in the community, known for our Kannur Shawarma, 
                  flavorful Beef Mandi, and the famous Peri Peri Chicken Charcoal.
                </p>
              </div>
              <div
                className={`relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 delay-200 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                }`}
              >
                {/* Chef Image Placeholder - Replace with actual image */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-700 flex items-center justify-center">
                  <div className="text-center text-white">
                    <span className="text-7xl">👨‍🍳</span>
                    <p className="mt-4 font-semibold">Our Master Chefs at Work</p>
                  </div>
                </div>
                {/* Uncomment when you have actual image */}
                {/* <Image src="/images/chef.jpg" alt="Chef cooking" fill className="object-cover" /> */}
              </div>
            </div>
          </div>
        </section>

        {/* Our Specialties with Background Image */}
        <section className="relative py-16 md:py-20 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: "url('/images/grill.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-black/70"></div>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 to-black/80 -z-10"></div>

          <div className="relative z-10 container mx-auto px-4 md:px-8">
            <div className="text-center mb-12">
              <p className="text-orange-400 font-semibold mb-2">What Makes Us Special</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Our Signature Qualities
              </h2>
              <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🔥",
                  title: "Charcoal Grilled",
                  description: "Authentic charcoal cooking that locks in flavor and gives that perfect smoky taste"
                },
                {
                  icon: "💰",
                  title: "Budget Friendly",
                  description: "Delicious meals starting from AED 1-50, making quality food accessible to all"
                },
                {
                  icon: "🍽️",
                  title: "Pure Ingredients",
                  description: "Made with pure ghee and the freshest ingredients, never compromising on quality"
                },
                {
                  icon: "🚚",
                  title: "Free Delivery",
                  description: "Free home delivery on all party orders, served hot and fresh at your doorstep"
                },
                {
                  icon: "⭐",
                  title: "Customer Approved",
                  description: "Rated 4.4 stars with 47+ reviews for our exceptional taste and service"
                },
                {
                  icon: "🌯",
                  title: "Signature Shawarma",
                  description: "Known for having the best shawarma in the Al Qasimiah locality"
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clean Kitchen Section */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div
                className={`order-2 md:order-1 relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-teal-700 flex items-center justify-center">
                  <div className="text-center text-white">
                    <span className="text-7xl">🧼</span>
                    <p className="mt-4 font-semibold">Hygienic & Clean Kitchen</p>
                  </div>
                </div>
                {/* <Image src="/images/kitchen.jpg" alt="Clean kitchen" fill className="object-cover" /> */}
              </div>
              <div
                className={`order-1 md:order-2 transition-all duration-700 delay-200 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                }`}
              >
                <p className="text-orange-600 font-semibold mb-2">Quality & Hygiene</p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Clean Kitchen, Happy Stomach
                </h2>
                <div className="w-20 h-1 bg-orange-600 mb-6"></div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  We maintain the highest standards of cleanliness and hygiene in our kitchens. 
                  Our team follows strict food safety protocols, ensuring every meal is prepared 
                  in a spotless environment.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  From regular health inspections to daily deep cleaning, we leave no stone 
                  unturned in providing you with safe, hygienic, and delicious food every single time.
                </p>
                <div className="flex gap-4 mt-6">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-600">Daily sanitization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-xl">✓</span>
                    <span className="text-gray-600">Fresh ingredients</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Branches */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="text-center mb-12">
              <p className="text-orange-600 font-semibold mb-2">Visit Us</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our Branches
              </h2>
              <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
              <p className="text-gray-600 mt-4">Two convenient locations in Sharjah</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {branches.map((branch, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-r from-orange-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${index * 0.2}s` }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{branch.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-yellow-500">★</span>
                        <span className="font-semibold">{branch.rating}</span>
                        <span className="text-gray-500 text-sm">rating</span>
                      </div>
                    </div>
                    <div className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm">
                      AED 1-50
                    </div>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="text-gray-500">📍</span>
                      <p className="text-gray-600 text-sm">{branch.address}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">📞</span>
                      <a href={`tel:${branch.phone}`} className="text-orange-600 hover:text-orange-700">
                        {branch.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-orange-600 text-white py-2 rounded-lg font-semibold hover:bg-orange-700 transition">
                      Get Directions
                    </button>
                    <button className="flex-1 border border-orange-600 text-orange-600 py-2 rounded-lg font-semibold hover:bg-orange-600 hover:text-white transition">
                      Call Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action with Background */}
        <section className="relative py-16 md:py-20 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/interior.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-orange-900/80"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-4 md:px-8 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience the Best Grill in Sharjah?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Visit our branch today or order online for free home delivery
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-700 transition-all duration-300 hover:scale-105">
                View Our Menu
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-orange-600 transition-all duration-300 hover:scale-105">
                Order Online
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}