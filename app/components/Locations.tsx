"use client";

import { useState, useEffect } from "react";

const locations = [
  {
    name: "Baqar Grill Al Qasimiah",
    rating: "4.4",
    reviews: "47",
    address: "Al Habtoor Tower - Al Nad - Hay Al Qasimiah - Sharjah",
    phone: "058 166 5504",
    hours: "Open · Closes 2:30 AM",
    features: ["Dine-in", "Kerbside pickup", "No-contact delivery"],
    mapLink: "#",
  },
  {
    name: "Baqar Grill Mahattah",
    rating: "3.8",
    reviews: "195",
    address: "Al Mahatta - Hay Al Qasimiah - Sharjah",
    phone: "050 341 8344",
    hours: "Open · Closes 12 AM",
    features: ["Dine-in", "Drive-through", "No-contact delivery"],
    mapLink: "#",
  },
];

export default function Locations() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("locations");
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
    <section id="locations" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-orange-600 font-semibold mb-2">Visit Us</p>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Locations
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Two convenient locations in Sharjah to serve you better
          </p>
        </div>

        {/* Location Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-gray-100 rounded-full p-1 inline-flex">
            {locations.map((loc, index) => (
              <button
                key={loc.name}
                onClick={() => setSelectedLocation(index)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedLocation === index
                    ? "bg-orange-600 text-white shadow-md"
                    : "text-gray-600 hover:text-orange-600"
                }`}
              >
                {loc.name}
              </button>
            ))}
          </div>
        </div>

        {/* Location Details */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl overflow-hidden hover-lift">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Map Placeholder */}
              <div className="h-64 md:h-auto bg-gradient-to-br from-orange-400 to-orange-700 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
                <div className="text-center relative z-10">
                  <div className="text-white text-6xl mb-4">📍</div>
                  <p className="text-white font-semibold">View on Maps</p>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-yellow-500 text-xl">★</span>
                  <span className="text-2xl font-bold text-gray-800">
                    {locations[selectedLocation].rating}
                  </span>
                  <span className="text-gray-500">
                    ({locations[selectedLocation].reviews} reviews)
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {locations[selectedLocation].name}
                </h3>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2">
                    <span className="text-gray-500">📍</span>
                    <p className="text-gray-600 text-sm">
                      {locations[selectedLocation].address}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">📞</span>
                    <a
                      href={`tel:${locations[selectedLocation].phone}`}
                      className="text-orange-600 hover:text-orange-700"
                    >
                      {locations[selectedLocation].phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">🕒</span>
                    <p className="text-green-600 font-medium">
                      {locations[selectedLocation].hours}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {locations[selectedLocation].features.map((feature) => (
                    <span
                      key={feature}
                      className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-700 transition-all duration-300 hover:scale-105">
                    Get Directions
                  </button>
                  <button className="flex-1 border border-orange-600 text-orange-600 px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 hover:text-white transition-all duration-300">
                    Call Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hours Note */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Updated by business • Both locations offer budget-friendly meals (AED 1-50 per person)</p>
        </div>
      </div>
    </section>
  );
}