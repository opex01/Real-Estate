import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import Cta from "./components/Cta";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Cards />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Cta />
        <Footer />
      </main>
    </>
  );
};

export default App;
