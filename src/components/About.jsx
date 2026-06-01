import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { User, MapPin, Mail, Award, BookOpen, Clock, Heart } from 'lucide-react';

const About = () => {
  const infoItems = [
    { icon: <User size={20} className="text-primary" />, label: 'Name', value: 'Hanushan B' },
    { icon: <BookOpen size={20} className="text-success" />, label: 'Education', value: 'MCA (Pursuing)' },
    { icon: <MapPin size={20} className="text-danger" />, label: 'Location', value: 'Madurai, Tamil Nadu, India' },
    { icon: <Mail size={20} className="text-warning" />, label: 'Email', value: 'hanushan25@gmail.com' }
  ];

  const strengths = [
    { title: 'Quick Learner', desc: 'Capable of grasping new coding concepts and frameworks rapidly.', color: 'var(--accent-blue)' },
    { title: 'Team Player', desc: 'Enthusiastic collaborator with excellent communication skills.', color: 'var(--accent-purple)' },
    { title: 'Positive Attitude', desc: 'Constructive approach towards challenging development hurdles.', color: 'var(--accent-cyan)' },
    { title: 'Time Management', desc: 'Highly organized with a solid track record of completing projects on time.', color: '#10b981' }
  ];

  return (
    <section id="about" className="py-5 position-relative">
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
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-secondary mt-2">Get to know my professional background, objective, and core strengths.</p>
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

        <Row className="gy-5 mt-2">
          {/* Objective & Bio Column */}
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="mb-4 d-flex align-items-center gap-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                My <span className="text-cyan-gradient">Objective</span> & Passion
              </h3>

              <p className="text-secondary mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                I am a highly motivated and detail-oriented **Master of Computer Applications (MCA)** student with a deep passion for web technologies and design. I specialize in building user-friendly frontend applications that combine beautiful aesthetics with flawless responsiveness.
              </p>

              <p className="text-secondary mb-5" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                With solid hands-on knowledge in frontend fundamentals like **HTML, CSS, JavaScript, and React.js**, as well as server-side databases like **MySQL**, I enjoy translating complex designs into clean, modular code. I am eager to apply my technical knowledge in the IT industry, contributing to creative teams while continuously expanding my software engineering expertise.
              </p>

              {/* Personal Details Grid */}
              <Row className="gy-3">
                {infoItems.map((item, idx) => (
                  <Col md={6} key={idx}>
                    <div
                      className="d-flex align-items-center gap-3 p-3 rounded-3"
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid var(--border-color)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 114, 255, 0.05)';
                        e.currentTarget.style.borderColor = 'rgba(0, 114, 255, 0.2)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                      }}
                    >
                      <div className="d-flex align-items-center justify-content-center p-2 rounded-circle" style={{ background: 'rgba(255,255,255,0.05)' }}>
                        {item.icon}
                      </div>
                      <div>
                        <small className="text-muted d-block text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '1px', fontWeight: 600 }}>{item.label}</small>
                        <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-primary)' }}>{item.value}</span>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </motion.div>
          </Col>

          {/* Strengths & Card Column */}
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
                Why <span className="text-gradient">Work With Me?</span>
              </h3>

              <Row className="g-4">
                {strengths.map((strength, idx) => (
                  <Col md={6} key={idx}>
                    <Card className="glass-card h-100 border text-start">
                      <Card.Body className="p-4 d-flex flex-column h-100">
                        <div
                          className="d-flex align-items-center justify-content-center p-3 rounded-3 mb-3"
                          style={{
                            background: `rgba(255,255,255,0.03)`,
                            width: '45px',
                            height: '45px',
                            border: `1px solid ${strength.color}40`,
                            color: strength.color
                          }}
                        >
                          {idx === 0 && <Award size={20} />}
                          {idx === 1 && <User size={20} />}
                          {idx === 2 && <Heart size={20} />}
                          {idx === 3 && <Clock size={20} />}
                        </div>
                        <h5 className="mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--text-primary)' }}>
                          {strength.title}
                        </h5>
                        <p className="text-secondary card-text" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                          {strength.desc}
                        </p>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
