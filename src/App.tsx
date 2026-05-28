/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import WhyChooseUs from "./components/WhyChooseUs";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Legal from "./components/Legal";
import Footer from "./components/Footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [selectedServiceTopic, setSelectedServiceTopic] = useState<string>("");

  // Helper to handle transitioning to contact tab with topic pre-focused
  const handleStartProjectWithTopic = (topic: string = "") => {
    setSelectedServiceTopic(topic);
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStartProjectGeneric = () => {
    setSelectedServiceTopic("");
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExploreServices = () => {
    setCurrentPage("home");
    // Scroll specifically to services after minor delay for activation
    setTimeout(() => {
      const servicesEl = document.getElementById("services");
      if (servicesEl) {
        servicesEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#0A0F1D] flex flex-col justify-between selection:bg-teal-400 selection:text-black">
      
      {/* Background Overlay Gradients for Luxury Visuals */}
      <div className="absolute top-0 inset-x-0 h-[60rem] pointer-events-none overflow-hidden z-0 bg-transparent">
        <div className="absolute top-[5%] left-[10%] w-[35rem] h-[35rem] rounded-full glow-gradient-1 opacity-20 blur-[90px]" />
        <div className="absolute top-[20%] right-[5%] w-[40rem] h-[40rem] rounded-full glow-gradient-2 opacity-15 blur-[120px]" />
      </div>

      {/* Primary Fixed Navigation Head */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        openContactModal={handleStartProjectGeneric}
      />

      {/* Main Content Area with fluid Page Transition animations */}
      <main className="flex-grow z-10 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {currentPage === "home" && (
              <>
                <Hero 
                  onStartProject={handleStartProjectGeneric} 
                  onExploreServices={handleExploreServices}
                />
                <About />
                <Services onStartProject={handleStartProjectWithTopic} />
                <Portfolio />
                <WhyChooseUs />
              </>
            )}

            {currentPage === "blog" && (
              <Blog />
            )}

            {currentPage === "contact" && (
              <Contact initialServiceValue={selectedServiceTopic} />
            )}

            {currentPage === "privacy-policy" && (
              <Legal initialTab="privacy" />
            )}

            {currentPage === "terms-of-service" && (
              <Legal initialTab="terms" />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Dynamic Unified Footer Layout */}
      <Footer 
        setCurrentPage={setCurrentPage} 
        openContactModal={handleStartProjectGeneric} 
      />
      
    </div>
  );
}
