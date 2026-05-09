"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="animate-slideLeft">
          <Link href="/">
            <h1 className="text-2xl md:text-3xl font-bold">
              <span className="text-orange-600">Baqar</span>
              <span className="text-gray-800"> Grill</span>
            </h1>
            <p className="text-xs text-gray-500">Al Qasimiah & Mahattah</p>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link, index) => (
            <li
              key={link.name}
              className="animate-fadeUp"
              style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
            >
              <Link
                href={link.href}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Order Button */}
        <div className="hidden md:block animate-slideRight">
          <button className="bg-orange-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-700 transition-all duration-300 hover:scale-105 hover:shadow-lg">
            Order Online
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-[72px] left-0 w-full bg-white shadow-xl transition-all duration-400 overflow-hidden ${
          isMenuOpen ? "max-h-96 py-6" : "max-h-0 py-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-5">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-700 hover:text-orange-600 font-medium text-lg transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <button className="bg-orange-600 text-white px-8 py-2 rounded-full font-semibold hover:bg-orange-700 transition-all mt-2">
            Order Online
          </button>
        </ul>
      </div>
    </header>
  );
}