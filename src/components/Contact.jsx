import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    
    // Build mailto link
    const emailTo = 'hanushan25@gmail.com';
    const emailSubject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const emailBody = encodeURIComponent(
      `Hello Hanushan,\n\n${formData.message}\n\nBest regards,\n${formData.name}\nEmail: ${formData.email}`
    );
    
    window.location.href = `mailto:${emailTo}?subject=${emailSubject}&body=${emailBody}`;
  };

  const contacts = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'hanushan25@gmail.com',
      link: 'mailto:hanushan25@gmail.com',
      color: 'var(--accent-blue)'
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+91 7010903898',
      link: 'tel:+917010903898',
      color: 'var(--accent-cyan)'
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Madurai, Tamil Nadu, India',
      link: 'https://maps.google.com/?q=Madurai, Tamil Nadu, India',
      color: 'var(--accent-purple)'
    }
  ];

  return (
    <section id="contact" className="py-5 position-relative">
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
              Contact <span className="text-gradient">Me</span>
            </h2>
            <p className="text-secondary mt-2">Get in touch directly or initiate an email workflow using the form below.</p>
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
          {/* Contact Details Cards */}
          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="d-flex flex-column gap-4 text-start h-100 justify-content-center"
            >
              <h3 className="mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                Let's <span className="text-gradient">Connect!</span>
              </h3>
              <p className="text-secondary mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
                Whether you have a job vacancy, internship opportunity, technical collaboration proposal, or just want to say hello, feel free to reach out. I am highly responsive and look forward to communicating with you!
              </p>

              {contacts.map((c, idx) => (
                <a 
                  key={idx}
                  href={c.link}
                  target={c.label === 'Location' ? '_blank' : '_self'}
                  rel="noreferrer"
                  className="text-decoration-none text-secondary"
                >
                  <Card 
                    className="glass-card border p-3"
                    style={{ transition: 'all 0.3s ease' }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = c.color;
                      e.currentTarget.style.transform = 'translateX(5px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'var(--glass-border)';
                      e.currentTarget.style.transform = 'none';
                    }}
                  >
                    <Card.Body className="p-0 d-flex align-items-center gap-3">
                      <div 
                        className="d-flex align-items-center justify-content-center p-3 rounded-3 text-white"
                        style={{ 
                          background: `linear-gradient(135deg, var(--bg-tertiary) 0%, ${c.color}60 100%)`, 
                          width: '50px', 
                          height: '50px',
                          border: `1px solid ${c.color}40`,
                          color: c.color
                        }}
                      >
                        {c.icon}
                      </div>
                      <div>
                        <small className="text-muted d-block text-uppercase" style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '1px' }}>{c.label}</small>
                        <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>{c.value}</span>
                      </div>
                    </Card.Body>
                  </Card>
                </a>
              ))}
            </motion.div>
          </Col>

          {/* Mail Composer Card */}
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="glass-card border p-4 p-md-5 text-start shadow">
                <Card.Body className="p-0">
                  <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Compose <span className="text-cyan-gradient">Email Message</span>
                  </h4>
                  
                  <form onSubmit={handleSendEmail} className="d-flex flex-column gap-3">
                    <Row className="gy-3">
                      <Col md={6}>
                        <div className="form-group">
                          <label className="mb-2 text-muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Your Name</label>
                          <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="form-control rounded-3 border-secondary border-opacity-20 text-white"
                            style={{ 
                              background: 'rgba(255,255,255,0.02)',
                              color: 'var(--text-primary)',
                              borderColor: 'var(--border-color)',
                              padding: '12px'
                            }} 
                            placeholder="John Doe"
                          />
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="form-group">
                          <label className="mb-2 text-muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Your Email</label>
                          <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="form-control rounded-3 border-secondary border-opacity-20 text-white"
                            style={{ 
                              background: 'rgba(255,255,255,0.02)',
                              color: 'var(--text-primary)',
                              borderColor: 'var(--border-color)',
                              padding: '12px'
                            }} 
                            placeholder="john@example.com"
                          />
                        </div>
                      </Col>
                    </Row>

                    <div className="form-group">
                      <label className="mb-2 text-muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Subject</label>
                      <input 
                        type="text" 
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="form-control rounded-3 border-secondary border-opacity-20 text-white"
                        style={{ 
                          background: 'rgba(255,255,255,0.02)',
                          color: 'var(--text-primary)',
                          borderColor: 'var(--border-color)',
                          padding: '12px'
                        }} 
                        placeholder="Job/Internship Opportunity"
                      />
                    </div>

                    <div className="form-group">
                      <label className="mb-2 text-muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Message</label>
                      <textarea 
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="form-control rounded-3 border-secondary border-opacity-20 text-white"
                        style={{ 
                          background: 'rgba(255,255,255,0.02)',
                          color: 'var(--text-primary)',
                          borderColor: 'var(--border-color)',
                          padding: '12px',
                          resize: 'none'
                        }} 
                        placeholder="Hi Hanushan, I saw your portfolio and wanted to discuss..."
                      />
                    </div>

                    <button 
                      type="submit"
                      className="glow-btn d-flex align-items-center justify-content-center gap-2 mt-2 w-100 py-3 rounded-3"
                    >
                      <Send size={18} /> Send Email
                    </button>
                  </form>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
      
      {styleInject}
    </section>
  );
};

// Simple input styling helper
const styleInject = (
  <style>{`
    .form-control:focus {
      background: rgba(255,255,255,0.05) !important;
      color: var(--text-primary) !important;
      border-color: var(--accent-cyan) !important;
      box-shadow: 0 0 10px rgba(0, 242, 254, 0.2) !important;
    }
  `}</style>
);

export default Contact;
