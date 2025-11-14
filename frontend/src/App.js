import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LiveDemo from "./components/LiveDemo";
import Pricing from "./components/Pricing";
import Comparison from "./components/Comparison";
import Testimonials from "./components/Testimonials";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <LiveDemo />
      <Pricing />
      <Comparison />
      <Testimonials />
      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;