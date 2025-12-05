import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Clients from "./components/Clients";
import "./App.css";

const App = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <Services />
      <Projects />
      <Clients />
      <About />
      <ContactForm />
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default App;
