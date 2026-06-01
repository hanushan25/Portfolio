import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { GraduationCap, Landmark, Calendar, Percent } from 'lucide-react';

const Education = () => {
  const educationItems = [
    {
      degree: 'Master of Computer Applications (MCA)',
      status: 'Pursuing',
      institution: 'Madurai Kamaraj University',
      duration: '2025 – 2027',
      score: 'In Progress',
      color: 'var(--accent-blue)'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      status: 'Completed',
      institution: 'Ultra Arts & Science College',
      duration: '2022 – 2025',
      score: '65%',
      color: 'var(--accent-purple)'
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      status: 'Completed',
      institution: 'Nehru Vidhyasalai Hr. Sec. School',
      duration: '2021 – 2022',
      score: '50.3%',
      color: 'var(--accent-cyan)'
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      status: 'Completed',
      institution: 'Nehru Vidhyasalai Hr. Sec. School',
      duration: '2019 – 2020',
      score: '51.6%',
      color: '#10b981'
    }
  ];

  return (
    <section id="education" className="py-5 position-relative">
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
              Education & <span className="text-gradient">Qualifications</span>
            </h2>
            <p className="text-secondary mt-2">A record of my academic pursuits, degrees, and foundational training.</p>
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

        {/* Education Grid */}
        <Row className="gy-4 justify-content-center mt-2">
          {educationItems.map((edu, idx) => (
            <Col lg={6} md={12} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="h-100"
              >
                <Card 
                  className="glass-card h-100 border text-start p-4"
                  style={{ position: 'relative', overflow: 'hidden' }}
                >
                  {/* Category Accent Stripe */}
                  <div 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '4px',
                      background: edu.color
                    }}
                  />

                  <Card.Body className="p-0 d-flex flex-column h-100">
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                      <div>
                        <span 
                          className="badge mb-2 text-uppercase d-inline-flex align-items-center gap-1"
                          style={{
                            background: `rgba(255,255,255,0.03)`,
                            border: `1px solid ${edu.color}30`,
                            color: edu.color,
                            padding: '4px 10px',
                            borderRadius: '6px',
                            fontSize: '0.7rem',
                            fontWeight: 600
                          }}
                        >
                          {edu.status}
                        </span>
                        <h3 className="mb-0" style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                          {edu.degree}
                        </h3>
                      </div>

                      <div className="d-flex align-items-center gap-2 text-muted px-3 py-1 rounded-pill border" style={{ background: 'rgba(255, 255, 255, 0.01)', fontSize: '0.8rem', fontWeight: 500, borderColor: 'var(--border-color)' }}>
                        <Calendar size={12} className="text-primary" />
                        <span>{edu.duration}</span>
                      </div>
                    </div>

                    <div className="d-flex flex-column gap-2 mb-3 mt-1 text-secondary">
                      <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.95rem' }}>
                        <Landmark size={16} className="text-muted flex-shrink-0" />
                        <span>{edu.institution}</span>
                      </div>

                      <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.95rem' }}>
                        <GraduationCap size={16} className="text-muted flex-shrink-0" />
                        <span>Score / Status: <strong>{edu.score}</strong></span>
                      </div>
                    </div>

                    {/* Accent detail info */}
                    <div className="mt-auto pt-3 border-top border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
                      <span className="text-uppercase text-muted" style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '1px' }}>
                        Academic Credential
                      </span>
                      {edu.score !== 'In Progress' && (
                        <div className="d-flex align-items-center gap-1 text-success" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                          <Percent size={14} /> Completed
                        </div>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Education;
