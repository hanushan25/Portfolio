import React, { useState, useEffect } from 'react';
import NavigationBar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [theme, setTheme] = useState('dark');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync theme with document class
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  };

  useEffect(() => {
    // Mouse move glow coordinator
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    // Scroll coordinator for scroll-to-top button
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Mouse Glow Background Effect */}
      <div 
        className="mouse-glow d-none d-lg-block"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`
        }}
      />

      {/* Main Navigation */}
      <NavigationBar theme={theme} toggleTheme={toggleTheme} />

      {/* Scrollable Main Content Wrapper */}
      <main style={{ overflow: 'hidden', position: 'relative' }}>
        
        {/* Hero Banner Panel */}
        <Hero />

        {/* Professional About Me Panel */}
        <About />

        {/* Dynamic Skill Indicator Panel */}
        <Skills />

        {/* Employment Timeline Section */}
        <Experience />

        {/* System & Design Projects Grid */}
        <Projects />

        {/* Educational Credentials Panel */}
        <Education />

        {/* Text Preview and Resume Download */}
        <ResumeSection />

        {/* Interactive Mail Composer Contact Area */}
        <Contact />

      </main>

      {/* Responsive Footer Info */}
      <Footer />

      {/* Dynamic Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="scroll-top-btn"
            aria-label="Scroll to top of page"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
