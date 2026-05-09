"use client";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedDishes from "./components/FeaturedDishes";
import Locations from "./components/Locations";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedDishes />
        <Locations />
      </main>
      <Footer />
    </>
  );
}