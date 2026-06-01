import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Sun, Moon, Menu, X } from 'lucide-react';

const NavigationBar = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section based on scroll position
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 150; // offset for nav height

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setExpanded(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // nav height offset
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <Navbar
      expand="lg"
      variant="dark"
      fixed="top"
      className={`custom-nav ${scrolled ? 'scrolled' : ''} py-3`}
      expanded={expanded}
    >
      <Container>
        <Navbar.Brand 
          onClick={() => handleNavClick('home')} 
          style={{ cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem' }}
          className="d-flex align-items-center"
        >
          <span className="text-gradient">HANUSHAN.DEV</span>
        </Navbar.Brand>
        
        <div className="d-flex align-items-center order-lg-3 gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="btn btn-link nav-link p-2 d-flex align-items-center justify-content-center text-primary-theme"
            style={{ 
              borderRadius: '50%', 
              background: 'rgba(255,255,255,0.06)',
              color: 'var(--text-primary)',
              width: '40px',
              height: '40px',
              border: '1px solid var(--border-color)',
              transition: 'all var(--transition-fast)'
            }}
            aria-label="Toggle light/dark theme"
          >
            {theme === 'dark' ? (
              <Sun size={20} className="text-warning" />
            ) : (
              <Moon size={20} style={{ color: 'var(--accent-purple)' }} />
            )}
          </button>

          <Navbar.Toggle
            aria-controls="navbar-nav"
            onClick={() => setExpanded(!expanded)}
            className="border-0 p-2 text-white"
            style={{ background: 'rgba(255,255,255,0.06)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {expanded ? <X size={20} style={{ color: 'var(--text-primary)' }} /> : <Menu size={20} style={{ color: 'var(--text-primary)' }} />}
          </Navbar.Toggle>
        </div>

        <Navbar.Collapse id="navbar-nav" className="order-lg-2">
          <Nav className="ms-auto gap-1 gap-lg-3 mt-3 mt-lg-0">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'skills', label: 'Skills' },
              { id: 'experience', label: 'Experience' },
              { id: 'projects', label: 'Projects' },
              { id: 'education', label: 'Education' },
              { id: 'resume', label: 'Resume' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <Nav.Link
                key={item.id}
                active={activeSection === item.id}
                onClick={() => handleNavClick(item.id)}
                className="px-3 py-2 rounded-pill text-center"
                style={{
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  fontFamily: 'var(--font-heading)',
                  color: activeSection === item.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: activeSection === item.id ? 'rgba(0, 114, 255, 0.1)' : 'transparent',
                  border: activeSection === item.id ? '1px solid rgba(0, 114, 255, 0.2)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
