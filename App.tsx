import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Authority from './components/Authority';
import Footer from './components/Footer';

// Global floating particles component
const FloatingParticles = () => {
  // Generate random particles
  const particles = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    size: Math.random() * 200 + 50,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-gradient-to-tr from-gray-100 to-transparent rounded-full opacity-40 blur-3xl"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 180, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-white text-nova-black font-sans selection:bg-nova-blue selection:text-white overflow-x-hidden relative">
      <FloatingParticles />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Manifesto />
        <Services />
        <Process />
        <Authority />
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}

export default App;