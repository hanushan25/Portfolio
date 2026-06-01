import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FileText, Download, User, Briefcase, GraduationCap, Sparkles } from 'lucide-react';

const ResumeSection = () => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    
    // Construct text representation of the resume
    const resumeText = `=========================================
HANUSHAN B - PORTFOLIO RESUME
=========================================
Location: Madurai, Tamil Nadu, India
Phone: +91 7010903898
Email: hanushan25@gmail.com
GitHub: https://github.com/hanushan25
LinkedIn: https://www.linkedin.com/in/hanushan-b-a320502a9/

-----------------------------------------
CAREER OBJECTIVE
-----------------------------------------
Motivated MCA student with hands-on knowledge in programming, web technologies, administrative operations, and accounting. Seeking an opportunity in the IT industry to apply and enhance technical and professional skills while contributing to organizational growth and efficiency.

-----------------------------------------
TECHNICAL SKILLS
-----------------------------------------
* Programming Languages: C, C++, JavaScript
* Web Technologies: HTML, CSS, React.js, Bootstrap CSS, Responsive Web Design
* Databases: MySQL
* Tools & Applications: MS Office (Word, Excel, PowerPoint)
* Other Skills: Basic Accounting, Financial Documentation, Office Administration

-----------------------------------------
PROFESSIONAL EXPERIENCE
-----------------------------------------
The Madurai Union Club
* Assistant Admin Officer (Promoted) | 2025 – Present
  - Managed day-to-day administrative operations and office coordination.
  - Organized and maintained official files, records, and correspondence.
  - Coordinated communication between departments and external stakeholders.

* Assistant Accountant | 2024 – Present
  - Maintained office accounts, ledgers, and financial records with accuracy.
  - Assisted in preparation and verification of financial documentation and reports.
  - Supported month-end and year-end accounting procedures.

-----------------------------------------
PROJECT
-----------------------------------------
Student Management System
* Technologies: C / C++, MySQL
* Description: Designed and developed a student record management application to store, retrieve, and manage student data.
* Highlights:
  - Implemented database-driven operations including CRUD functionality for student information.
  - Focused on user-friendly interface design and efficient data handling using relational database concepts.

-----------------------------------------
EDUCATION
-----------------------------------------
* Master of Computer Applications (MCA) – Pursuing
  Madurai Kamaraj University | 2025 – 2027
* Bachelor of Computer Applications (BCA) – 65%
  Ultra Arts & Science College | 2022 – 2025
* Higher Secondary Certificate (HSC) – 50.3%
  Nehru Vidhyasalai Hr. Sec. School | 2021 – 2022
* Secondary School Leaving Certificate (SSLC) – 51.6%
  Nehru Vidhyasalai Hr. Sec. School | 2019 – 2020

-----------------------------------------
KEY STRENGTHS
-----------------------------------------
* Quick Learner
* Team Player
* Positive Attitude
* Time Management

-----------------------------------------
PERSONAL DETAILS
-----------------------------------------
* Father's Name: Babu S
* Date of Birth: 25 August 2004
* Nationality: Indian
* Languages Known: Tamil, English, Telugu
=========================================
Generated from Hanushan's Web Portfolio.
`;

    // Package as file download
    setTimeout(() => {
      const element = document.createElement("a");
      const file = new Blob([resumeText], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = "Hanushan_B_Resume.txt";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      setDownloading(false);
    }, 1200);
  };

  return (
    <section id="resume" className="py-5 position-relative">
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
              Interactive <span className="text-gradient">Resume</span>
            </h2>
            <p className="text-secondary mt-2">Preview my professional timeline and download a copy for offline storage.</p>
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
          <Col lg={8}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="glass-card border p-4 text-start shadow-lg">
                <Card.Body className="p-2 p-md-4">
                  {/* Top Header Card */}
                  <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 pb-4 border-bottom border-secondary border-opacity-10 gap-3">
                    <div className="d-flex align-items-center gap-3">
                      <div 
                        className="d-flex align-items-center justify-content-center p-3 rounded-3 text-white"
                        style={{ background: 'var(--gradient-primary)', width: '56px', height: '56px' }}
                      >
                        <FileText size={24} />
                      </div>
                      <div>
                        <h4 className="mb-0" style={{ fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                          Hanushan B
                        </h4>
                        <small className="text-muted" style={{ fontWeight: 500 }}>Junior Frontend Developer | MCA Candidate</small>
                      </div>
                    </div>

                    <button 
                      onClick={handleDownload} 
                      disabled={downloading}
                      className="glow-btn d-flex align-items-center gap-2"
                      style={{ fontSize: '0.9rem', padding: '10px 22px' }}
                    >
                      {downloading ? (
                        <>Preparing...</>
                      ) : (
                        <>
                          <Download size={16} /> Download CV
                        </>
                      )}
                    </button>
                  </div>

                  {/* Summary preview block */}
                  <Row className="gy-4">
                    <Col md={6}>
                      <h5 className="mb-3 d-flex align-items-center gap-2 text-gradient" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                        <User size={16} className="text-primary" /> Career Summary
                      </h5>
                      <p className="text-secondary" style={{ fontSize: '0.85rem', lineHeight: '1.7' }}>
                        Motivated and structured MCA student seeking a frontend software engineering career. Solid base in HTML, CSS, JavaScript, React.js, and database schema workflows.
                      </p>
                    </Col>

                    <Col md={6}>
                      <h5 className="mb-3 d-flex align-items-center gap-2 text-cyan-gradient" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                        <Sparkles size={16} className="text-info" /> Key Strengths
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        {['Quick Learner', 'Team Collaboration', 'Responsive Design', 'Problem Solving', 'Ledger Accounting', 'Database CRUD'].map((str, sIdx) => (
                          <span 
                            key={sIdx}
                            className="badge text-secondary border"
                            style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'var(--border-color)', padding: '5px 10px', fontSize: '0.75rem', fontWeight: 500 }}
                          >
                            {str}
                          </span>
                        ))}
                      </div>
                    </Col>

                    <Col md={6}>
                      <h5 className="mb-3 d-flex align-items-center gap-2 text-gradient" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                        <Briefcase size={16} className="text-primary" /> Recent Employment
                      </h5>
                      <div className="mb-2">
                        <small className="d-block text-muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>The Madurai Union Club</small>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Assistant Admin Officer</span>
                        <p className="text-secondary mb-0" style={{ fontSize: '0.8rem' }}>2025 – Present (Promoted)</p>
                      </div>
                      <div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Assistant Accountant</span>
                        <p className="text-secondary mb-0" style={{ fontSize: '0.8rem' }}>2024 – Present</p>
                      </div>
                    </Col>

                    <Col md={6}>
                      <h5 className="mb-3 d-flex align-items-center gap-2 text-cyan-gradient" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                        <GraduationCap size={16} className="text-info" /> Education Focus
                      </h5>
                      <div className="mb-2">
                        <small className="d-block text-muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Madurai Kamaraj University</small>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>MCA (Pursuing)</span>
                        <p className="text-secondary mb-0" style={{ fontSize: '0.8rem' }}>2025 – 2027</p>
                      </div>
                      <div>
                        <small className="d-block text-muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Ultra Arts & Science College</small>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>BCA Graduate (65%)</span>
                        <p className="text-secondary mb-0" style={{ fontSize: '0.8rem' }}>2022 – 2025</p>
                      </div>
                    </Col>
                  </Row>

                  {/* Footing note */}
                  <div 
                    className="mt-4 pt-3 border-top border-secondary border-opacity-10 d-flex flex-wrap justify-content-between align-items-center text-muted gap-2"
                    style={{ fontSize: '0.75rem' }}
                  >
                    <span>Last Updated: May 2026</span>
                    <span>Ready for recruitment verification</span>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ResumeSection;
