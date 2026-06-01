import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Cpu, CheckCircle } from 'lucide-react';
import dashboardImg from '../assets/project_dashboard.png';

// Inline SVG components for Github
const GithubIcon = ({ size = 24 }) => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height={size} width={size} xmlns="http://www.w3.org/2000/svg">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const Projects = () => {
  const projects = [
    {
      title: 'Student Management System',
      description: 'Designed and developed a desktop student record management system to store, retrieve, and manage student data efficiently.',
      category: 'System Development',
      image: dashboardImg,
      tech: ['C / C++', 'MySQL', 'Relational Database'],
      features: [
        'Implemented database-driven CRUD operations for student records.',
        'Structured query handling to store and retrieve details instantaneously.',
        'Designed simple, user-friendly console-based flow with robust data validation.'
      ],
    },
    {
      title: 'React Developer Portfolio Hub',
      description: 'A premium, modern, fully responsive personal portfolio website showcasing junior frontend developer expertise.',
      category: 'Web Development',
      image: dashboardImg,
      tech: ['React.js', 'Bootstrap 5', 'Framer Motion', 'Lucide React'],
      features: [
        'Created high-end glassmorphism design system using CSS custom properties.',
        'Added typewriter text animations and scroll-triggered fade interactions.',
        'Integrated dynamic theme switching (Dark/Light mode) without layout flash.'
      ],
    },
    {
      title: 'Interactive Weather Dashboard',
      description: 'A beautiful frontend application showcasing current forecasts, weather charts, and dynamic styling based on conditions.',
      category: 'Web Development',
      image: dashboardImg,
      tech: ['React.js', 'JavaScript (ES6+)', 'Bootstrap CSS', 'Web APIs'],
      features: [
        'Integrates open REST APIs for real-time weather analytics and metrics.',
        'Built interactive search and location-aware forecast updates.',
        'Custom interactive weather indicators and responsive layouts.'
      ],
    }
  ];

  return (
    <section id="projects" className="py-5 position-relative">
      <Container className="my-5">
        {/* Section Header */}
        <div className="text-center section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-uppercase" style={{ fontFamily: 'var(--font-heading)' }}>
              My <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-secondary mt-2">A showcase of systems and frontend web applications I have built and developed.</p>
            <div
              style={{
                width: '60px',
                height: '4px',
                background: 'var(--gradient-primary)',
                margin: '15px auto 0',
                borderRadius: '2px'
              }}
            />
          </motion.div>
        </div>

        {/* Projects Grid */}
        <Row className="g-4 mt-2">
          {projects.map((proj, idx) => (
            <Col lg={4} md={6} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="h-100"
              >
                <Card className="glass-card h-100 border text-start d-flex flex-column">
                  {/* Card Image */}
                  <div className="position-relative overflow-hidden" style={{ height: '200px', borderTopLeftRadius: '15px', borderTopRightRadius: '15px' }}>
                    <Card.Img
                      variant="top"
                      src={proj.image}
                      style={{
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform var(--transition-slow)'
                      }}
                      className="project-card-img"
                    />
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                      style={{ background: 'rgba(10, 12, 18, 0.4)' }}
                    />
                    <span
                      className="position-absolute top-3 end-3 badge"
                      style={{
                        background: 'rgba(0, 114, 255, 0.85)',
                        backdropFilter: 'blur(4px)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: '1px solid rgba(255,255,255,0.1)'
                      }}
                    >
                      {proj.category}
                    </span>
                  </div>

                  <Card.Body className="p-4 d-flex flex-column flex-grow-1">
                    <h4 className="mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {proj.title}
                    </h4>

                    <Card.Text className="text-secondary mb-4" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                      {proj.description}
                    </Card.Text>

                    {/* Features checklist */}
                    <div className="mb-4 flex-grow-1">
                      <h6 className="text-uppercase text-muted mb-2" style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px' }}>
                        Key Accomplishments:
                      </h6>
                      {proj.features.map((feat, fIdx) => (
                        <div key={fIdx} className="d-flex align-items-start gap-2 mb-2 text-secondary" style={{ fontSize: '0.85rem' }}>
                          <CheckCircle size={14} className="mt-1 flex-shrink-0 text-success" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech badges */}
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {proj.tech.map((t, tIdx) => (
                        <span key={tIdx} className="tech-badge">
                          {tIdx % 2 === 0 ? <Code2 size={12} className="text-primary" /> : <Cpu size={12} className="text-warning" />}
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    {(proj.github || proj.demo) && (
                      <div className="d-flex gap-3 mt-auto border-top border-secondary border-opacity-10 pt-3">
                        {proj.github && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noreferrer"
                            className="outline-glow-btn text-center d-flex align-items-center justify-content-center gap-2 flex-fill"
                            style={{ fontSize: '0.85rem', padding: '8px 16px' }}
                          >
                            <GithubIcon size={16} /> Code
                          </a>
                        )}

                        {proj.demo && (
                          <a
                            href={proj.demo}
                            className="glow-btn text-center d-flex align-items-center justify-content-center gap-2 flex-fill"
                            style={{ fontSize: '0.85rem', padding: '8px 16px' }}
                          >
                            <ExternalLink size={16} /> Live Demo
                          </a>
                        )}
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
      <style>{`
        .glass-card:hover .project-card-img {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default Projects;
