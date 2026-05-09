"use client";

import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const branches = [
    {
      name: "Baqar Grill Al Qasimiah",
      rating: "4.4",
      phone: "058 166 5504",
      address: "Al Habtoor Tower - Al Nad - Hay Al Qasimiah - Sharjah",
      hours: "Open · Closes 2:30 AM",
      features: ["Dine-in", "Kerbside pickup", "No-contact delivery"],
      mapLink: "https://maps.google.com/?q=Al+Habtoor+Tower+Sharjah",
      directions: "https://maps.google.com/?daddr=Al+Habtoor+Tower+Sharjah",
    },
    {
      name: "Baqar Grill Mahattah",
      rating: "3.8",
      phone: "050 341 8344",
      address: "Al Mahatta - Hay Al Qasimiah - Sharjah",
      hours: "Open · Closes 12 AM",
      features: ["Dine-in", "Drive-through", "No-contact delivery"],
      mapLink: "https://maps.google.com/?q=Al+Mahatta+Sharjah",
      directions: "https://maps.google.com/?daddr=Al+Mahatta+Sharjah",
    },
    {
      name: "Baqar Grill (Additional Branches)",
      rating: "—",
      phone1: "055 252 7563",
      phone2: "050 507 2428",
      address: "Multiple locations across Sharjah",
      hours: "Call for branch hours",
      features: ["Free delivery", "Party orders accepted"],
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple form submission without backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Header />
      <main className="pt-24 pb-12 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
              Contact <span className="text-orange-600">Us</span>
            </h1>
            <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Visit our branches, give us a call, or send us a message. We'd love to hear from you!
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-3">📞</div>
              <h3 className="font-bold text-lg mb-2">Call Us</h3>
              <p className="text-orange-600 font-semibold">058 166 5504</p>
              <p className="text-orange-600 font-semibold">050 341 8344</p>
              <p className="text-gray-500 text-sm mt-2">Daily, 10 AM - 2:30 AM</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-bold text-lg mb-2">Visit Us</h3>
              <p className="text-gray-600 text-sm">Al Qasimiah & Mahattah</p>
              <p className="text-gray-600 text-sm">Sharjah, UAE</p>
              <a href="#" className="text-orange-600 text-sm mt-2 inline-block">Get Directions →</a>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-3">🍽️</div>
              <h3 className="font-bold text-lg mb-2">Order Online</h3>
              <p className="text-gray-600 text-sm">Available on</p>
              <div className="flex justify-center gap-3 mt-2">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">smiles</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">talabat</span>
              </div>
            </div>
          </div>

          {/* Branches Section */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
            Our <span className="text-orange-600">Branches</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {branches.map((branch, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
                  <h3 className="text-xl font-bold text-white">{branch.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {branch.rating !== "—" && (
                      <>
                        <span className="text-yellow-300 text-sm">★</span>
                        <span className="text-white text-sm">{branch.rating} rating</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-3">
                      <span className="text-gray-500">📍</span>
                      <p className="text-gray-600 text-sm">{branch.address}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">📞</span>
                      {branch.phone ? (
                        <a href={`tel:${branch.phone}`} className="text-orange-600 hover:text-orange-700">
                          {branch.phone}
                        </a>
                      ) : (
                        <div className="flex gap-3">
                          <a href={`tel:${branch.phone1}`} className="text-orange-600 hover:text-orange-700">
                            {branch.phone1}
                          </a>
                          <span className="text-gray-400">|</span>
                          <a href={`tel:${branch.phone2}`} className="text-orange-600 hover:text-orange-700">
                            {branch.phone2}
                          </a>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">🕒</span>
                      <p className="text-green-600 font-medium text-sm">{branch.hours}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {branch.features.map((feature) => (
                      <span key={feature} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                  {branch.directions && (
                    <a
                      href={branch.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center bg-orange-600 text-white py-2 rounded-lg font-semibold hover:bg-orange-700 transition"
                    >
                      Get Directions
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map & Contact Form Row */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Google Maps Embed */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="bg-orange-600 px-6 py-3">
                <h3 className="text-white font-bold">Find Us on Map</h3>
              </div>
              <div className="h-80 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7219.935844917988!2d55.396328!3d25.338523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5e5e5e5e5e5e%3A0x0!2zMjXCsDIwJzE4LjciTiA1NcKwMjMnNDYuOCJF!5e0!3m2!1sen!2sae!4v1234567890123!5m2!1sen!2sae"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Baqar Grill Location"
                ></iframe>
              </div>
              <div className="p-4 bg-gray-50 text-center">
                <p className="text-sm text-gray-500">📍 Al Qasimiah & Mahattah, Sharjah</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-orange-600 px-6 py-3">
                <h3 className="text-white font-bold">Send Us a Message</h3>
              </div>
              <div className="p-6">
                {isSubmitted && (
                  <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-center animate-fadeUp">
                    ✓ Thank you! We'll get back to you soon.
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent resize-none"
                      placeholder="Tell us about your experience or ask a question..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-all duration-300 hover:scale-[1.02]"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Working Hours Banner */}
          <div className="mt-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
              <div>
                <h3 className="text-xl font-bold">🍽️ Opening Hours</h3>
                <p className="text-sm opacity-90">Both branches open daily</p>
              </div>
              <div>
                <p className="font-semibold">Al Qasimiah</p>
                <p className="text-sm">10:00 AM - 2:30 AM</p>
              </div>
              <div>
                <p className="font-semibold">Mahattah</p>
                <p className="text-sm">10:00 AM - 12:00 AM</p>
              </div>
              <div>
                <p className="font-semibold">Free Delivery</p>
                <p className="text-sm">On all party orders</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}