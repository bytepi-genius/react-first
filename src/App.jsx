import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Lock to dark mode permanently to match reference
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-accent/30 relative overflow-hidden">
      {/* CSS Stars Background layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="stars absolute top-0 left-0"></div>
        <div className="stars-2 absolute top-0 left-0"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <Navbar />
        <main className="w-full flex flex-col items-center">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
