import { useState, useEffect } from 'react';
import CosmicBackground from './components/CosmicBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Publications from './sections/Publications';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for resources
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-cosmic-bg">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-cosmic-primary/30 border-t-cosmic-accent rounded-full animate-spin" />
          <div className="text-cosmic-accent font-mono tracking-widest text-sm animate-pulse">INITIALIZING SYSTEM...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-cosmic-bg text-gray-200 min-h-screen font-sans selection:bg-cosmic-primary selection:text-white">
      <CustomCursor />
      <CosmicBackground />

      <div className="relative z-10 flex flex-col">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Publications />
          <Skills />
          <Contact />
        </main>

        <footer className="py-8 text-center border-t border-white/5 relative z-10">
          <p className="text-gray-500 font-mono text-sm">
            © {new Date().getFullYear()} DK's Portfolio.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
