import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Assistant Admin Officer (Promoted)',
      company: 'The Madurai Union Club',
      duration: '2025 – Present',
      description: 'Promoted to manage broader administrative workflows, coordination, and record operations.',
      bullets: [
        'Managed day-to-day administrative operations and office coordination.',
        'Organized and maintained official files, records, and correspondence.',
        'Coordinated communication between departments and external stakeholders.'
      ],
      skills: ['Office Administration', 'Team Leadership', 'Stakeholder Coordination', 'Time Management']
    },
    {
      role: 'Assistant Accountant',
      company: 'The Madurai Union Club',
      duration: '2024 – Present',
      description: 'Responsible for maintaining financial integrity, ledger reporting, and month-end closing.',
      bullets: [
        'Maintained office accounts, ledgers, and financial records with accuracy.',
        'Assisted in preparation and verification of financial documentation and reports.',
        'Supported month-end and year-end accounting procedures.'
      ],
      skills: ['Basic Accounting', 'Financial Ledger Maintenance', 'Documentation Audit', 'MS Office']
    }
  ];

  return (
    <section id="experience" className="py-5 position-relative">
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
              Professional <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-secondary mt-2">A summary of my roles, career progress, and professional contributions.</p>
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

        <Row className="justify-content-center mt-5">
          <Col lg={10}>
            <div className="timeline">
              {experiences.map((exp, idx) => (
                <div className="timeline-item" key={idx}>
                  {/* Timeline circular node marker */}
                  <div className="timeline-marker" />
                  
                  <motion.div
                    initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                  >
                    <Card className="glass-card border p-4 text-start">
                      <Card.Body className="p-0">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                          <div>
                            <span 
                              className="badge mb-2 text-uppercase d-inline-flex align-items-center gap-1"
                              style={{ 
                                background: idx === 0 ? 'var(--gradient-cyan-blue)' : 'rgba(168, 85, 247, 0.1)', 
                                border: `1px solid ${idx === 0 ? 'rgba(0, 242, 254, 0.3)' : 'rgba(168, 85, 247, 0.3)'}`,
                                color: idx === 0 ? '#fff' : 'var(--accent-purple)',
                                padding: '6px 12px',
                                borderRadius: '6px',
                                fontSize: '0.75rem',
                                fontWeight: 600
                              }}
                            >
                              <Briefcase size={12} /> {idx === 0 ? 'Current Role' : 'Professional Experience'}
                            </span>
                            <h3 className="mb-0" style={{ fontSize: '1.4rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                              {exp.role}
                            </h3>
                            <h4 className="text-secondary mt-1 mb-0" style={{ fontSize: '1.05rem', fontWeight: 500 }}>
                              {exp.company}
                            </h4>
                          </div>
                          <div 
                            className="d-flex align-items-center gap-2 text-muted px-3 py-1 rounded-pill border"
                            style={{ background: 'rgba(255, 255, 255, 0.02)', fontSize: '0.85rem', fontWeight: 500, borderColor: 'var(--border-color)' }}
                          >
                            <Calendar size={14} className="text-primary" />
                            <span>{exp.duration}</span>
                          </div>
                        </div>

                        <p className="text-secondary mb-3" style={{ fontSize: '0.95rem', fontStyle: 'italic' }}>
                          {exp.description}
                        </p>

                        <div className="mb-4">
                          {exp.bullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="d-flex align-items-start gap-2 mb-2 text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                              <CheckCircle2 size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--accent-cyan)' }} />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>

                        {/* Technology and Skills Badges */}
                        <div className="d-flex flex-wrap gap-2 border-top border-secondary border-opacity-10 pt-3">
                          {exp.skills.map((skill, sIdx) => (
                            <span className="tech-badge" key={sIdx}>
                              <ChevronRight size={12} className="text-primary" />
                              {skill}
                            </span>
                          ))}
                        </div>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Experience;
