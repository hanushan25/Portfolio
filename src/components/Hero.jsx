import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download } from 'lucide-react';
import avatarImg from '../assets/developer_avatar.png';

// Inline SVG components for Github and Linkedin
const GithubIcon = ({ size = 24 }) => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height={size} width={size} xmlns="http://www.w3.org/2000/svg">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height={size} width={size} xmlns="http://www.w3.org/2000/svg">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Typewriter = ({ words }) => {
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const activeWord = words[currentWordIdx];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length - 1));
        setTypingSpeed(75);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length + 1));
        setTypingSpeed(150);
      }, typingSpeed);
    }

    if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIdx((prev) => (prev + 1) % words.length);
      setTypingSpeed(200); // Pause before next word
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx, words, typingSpeed]);

  return (
    <span className="text-cyan-gradient" style={{ borderRight: '2px solid var(--accent-cyan)', paddingRight: '4px' }}>
      {currentText}
    </span>
  );
};

const Hero = () => {
  const words = ["React Developer", "MCA Student", "UI/UX Enthusiast", "Problem Solver"];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="d-flex align-items-center justify-content-center min-vh-100 position-relative pt-5"
      style={{ overflow: 'hidden' }}
    >
      {/* Background Decorative Neon Orbs */}
      <div 
        position="absolute"
        style={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          background: 'rgba(0, 114, 255, 0.15)',
          filter: 'blur(80px)',
          borderRadius: '50%',
          top: '20%',
          left: '10%',
          pointerEvents: 'none'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          background: 'rgba(168, 85, 247, 0.12)',
          filter: 'blur(100px)',
          borderRadius: '50%',
          bottom: '15%',
          right: '10%',
          pointerEvents: 'none'
        }}
      />

      <Container className="position-relative" style={{ zIndex: 10 }}>
        <Row className="align-items-center gy-5">
          <Col lg={7} className="text-center text-lg-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h5 className="text-uppercase tracking-wider mb-3" style={{ color: 'var(--accent-cyan)', fontWeight: 600, letterSpacing: '3px', fontSize: '0.9rem' }}>
                Welcome to my digital space
              </h5>
              
              <h1 className="hero-title mb-4">
                Hi, I'm <span className="text-gradient">Hanushan B</span>
              </h1>
              
              <h3 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                Junior <Typewriter words={words} />
              </h3>
              
              <p className="lead mb-5 text-secondary" style={{ maxWidth: '600px', fontSize: '1.1rem', lineHeight: '1.7' }}>
                A highly motivated MCA student and Frontend Developer from Madurai, Tamil Nadu, India. Passionate about building sleek, fully responsive, and highly interactive user interfaces that provide seamless digital experiences.
              </p>
              
              {/* CTA buttons */}
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mb-5">
                <button 
                  onClick={() => handleScrollTo('projects')}
                  className="glow-btn d-inline-flex align-items-center gap-2"
                >
                  View Projects <ArrowRight size={18} />
                </button>
                
                <button 
                  onClick={() => handleScrollTo('resume')}
                  className="outline-glow-btn d-inline-flex align-items-center gap-2"
                >
                  View Resume <Download size={18} />
                </button>
              </div>

              {/* Social links */}
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-4">
                <span className="text-muted text-uppercase" style={{ fontSize: '0.8rem', letterSpacing: '2px', fontWeight: 600 }}>Connect:</span>
                
                <a 
                  href="https://github.com/hanushan25" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-secondary hover-accent d-flex align-items-center justify-content-center"
                  style={{ transition: 'all var(--transition-fast)', cursor: 'pointer' }}
                  title="GitHub"
                >
                  <GithubIcon size={24} />
                </a>

                <a 
                  href="https://www.linkedin.com/in/hanushan-b-a320502a9/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-secondary hover-accent d-flex align-items-center justify-content-center"
                  style={{ transition: 'all var(--transition-fast)' }}
                  title="LinkedIn"
                >
                  <LinkedinIcon size={24} />
                </a>

                <a 
                  href="mailto:hanushan25@gmail.com" 
                  className="text-secondary hover-accent d-flex align-items-center justify-content-center"
                  style={{ transition: 'all var(--transition-fast)' }}
                  title="Email"
                >
                  <Mail size={24} />
                </a>
              </div>
            </motion.div>
          </Col>

          <Col lg={5} className="d-flex justify-content-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="position-relative"
            >
              {/* Outer Glowing Border Ring */}
              <div 
                style={{
                  position: 'absolute',
                  top: '-10px',
                  left: '-10px',
                  right: '-10px',
                  bottom: '-10px',
                  background: 'var(--gradient-primary)',
                  borderRadius: '50%',
                  filter: 'blur(10px)',
                  opacity: 0.6,
                  zIndex: 0,
                  animation: 'spin 10s linear infinite'
                }}
              />

              {/* Glowing Halo */}
              <div 
                style={{
                  position: 'absolute',
                  top: '-5px',
                  left: '-5px',
                  right: '-5px',
                  bottom: '-5px',
                  background: 'var(--bg-primary)',
                  borderRadius: '50%',
                  zIndex: 1
                }}
              />

              {/* Avatar Frame */}
              <div 
                className="position-relative rounded-circle overflow-hidden shadow-lg border border-3"
                style={{
                  width: '320px',
                  height: '320px',
                  zIndex: 2,
                  borderColor: 'rgba(0, 242, 254, 0.5)',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img 
                  src={avatarImg} 
                  alt="Hanushan B Developer Avatar" 
                  className="img-fluid"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'all 0.5s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>

              {/* Badge Overlay */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card position-absolute px-3 py-2 d-flex align-items-center gap-2 border"
                style={{
                  bottom: '20px',
                  left: '-30px',
                  zIndex: 5,
                  borderRadius: '12px'
                }}
              >
                <span className="d-block rounded-circle bg-success" style={{ width: '10px', height: '10px' }} />
                <small style={{ fontWeight: 600, fontSize: '0.8rem' }}>Available for Internships</small>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>

      {/* Embedded CSS spinner for the glowing spinning border */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .hover-accent:hover {
          color: var(--accent-blue) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
};

export default Hero;
