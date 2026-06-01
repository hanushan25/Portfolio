import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Mail, Heart } from 'lucide-react';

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

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <footer 
      className="py-5 border-top" 
      style={{ 
        background: 'var(--bg-secondary)', 
        borderColor: 'var(--border-color)',
        position: 'relative',
        zIndex: 5
      }}
    >
      <Container>
        <Row className="gy-4 align-items-center">
          {/* Logo brand & tagline */}
          <Col md={4} className="text-center text-md-start">
            <h4 
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, cursor: 'pointer' }}
              className="text-gradient mb-2"
              onClick={() => handleNavClick('home')}
            >
              HANUSHAN.DEV
            </h4>
            <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>
              Building custom frontend web applications and relational management systems.
            </p>
          </Col>

          {/* Quick links list */}
          <Col md={5} className="d-flex flex-wrap justify-content-center gap-3">
            {navLinks.map((link) => (
              <span
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="text-secondary text-decoration-none"
                style={{ 
                  cursor: 'pointer', 
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  transition: 'color var(--transition-fast)'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-blue)'}
                onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {link.label}
              </span>
            ))}
          </Col>

          {/* Social icons */}
          <Col md={3} className="d-flex justify-content-center justify-content-md-end gap-3">
            <a 
              href="https://github.com/hanushan25" 
              target="_blank" 
              rel="noreferrer"
              className="d-flex align-items-center justify-content-center rounded-circle border"
              style={{ 
                width: '40px', 
                height: '40px', 
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-color)',
                background: 'rgba(255,255,255,0.02)',
                transition: 'all var(--transition-fast)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-blue)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.background = 'rgba(0,114,255,0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
              }}
              title="GitHub"
            >
              <GithubIcon size={18} />
            </a>

            <a 
              href="https://www.linkedin.com/in/hanushan-b-a320502a9/" 
              target="_blank" 
              rel="noreferrer"
              className="d-flex align-items-center justify-content-center rounded-circle border"
              style={{ 
                width: '40px', 
                height: '40px', 
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-color)',
                background: 'rgba(255,255,255,0.02)',
                transition: 'all var(--transition-fast)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-purple)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.background = 'rgba(168,85,247,0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
              }}
              title="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>

            <a 
              href="mailto:hanushan25@gmail.com" 
              className="d-flex align-items-center justify-content-center rounded-circle border"
              style={{ 
                width: '40px', 
                height: '40px', 
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-color)',
                background: 'rgba(255,255,255,0.02)',
                transition: 'all var(--transition-fast)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.background = 'rgba(0,242,254,0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
              }}
              title="Email"
            >
              <Mail size={18} />
            </a>
          </Col>
        </Row>

        {/* Divider line & copyright statement */}
        <Row className="mt-4 pt-4 border-top border-secondary border-opacity-10">
          <Col className="text-center text-muted" style={{ fontSize: '0.8rem' }}>
            <p className="mb-1">
              &copy; {currentYear} Hanushan B. All Rights Reserved.
            </p>
            <p className="mb-0">
              Built with <Heart size={12} className="text-danger fill-danger mx-1" style={{ display: 'inline', fill: 'red' }} /> by <span className="text-white" style={{ fontWeight: 600 }}>Hanushan B</span> using React & Bootstrap.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
