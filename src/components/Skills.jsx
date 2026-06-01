import React, { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Layout, Database, Wrench, MoreHorizontal } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Skills', icon: <MoreHorizontal size={18} /> },
    { id: 'frontend', name: 'Frontend', icon: <Layout size={18} /> },
    { id: 'programming', name: 'Languages', icon: <Code size={18} /> },
    { id: 'database', name: 'Databases', icon: <Database size={18} /> },
    { id: 'tools', name: 'Tools & Office', icon: <Wrench size={18} /> }
  ];

  const skillData = [
    // Frontend
    { name: 'HTML5', level: 95, category: 'frontend', color: '#e34c26' },
    { name: 'CSS3', level: 90, category: 'frontend', color: '#264de4' },
    { name: 'JavaScript (ES6+)', level: 85, category: 'frontend', color: '#f7df1e' },
    { name: 'React.js', level: 80, category: 'frontend', color: '#61dafb' },
    { name: 'Bootstrap CSS', level: 85, category: 'frontend', color: '#7952b3' },
    { name: 'Responsive Web Design', level: 90, category: 'frontend', color: '#00f2fe' },
    
    // Languages
    { name: 'C', level: 75, category: 'programming', color: '#a8b9cc' },
    { name: 'C++', level: 80, category: 'programming', color: '#f34b7d' },
    { name: 'JavaScript', level: 85, category: 'programming', color: '#f7df1e' },

    // Databases
    { name: 'MySQL', level: 80, category: 'database', color: '#00758f' },
    { name: 'Relational DB Concepts', level: 85, category: 'database', color: '#0072ff' },

    // Tools & Applications
    { name: 'MS Office Suite', level: 90, category: 'tools', color: '#d83b01' },
    { name: 'Office Administration', level: 85, category: 'tools', color: '#a855f7' },
    { name: 'Basic Accounting & Ledgers', level: 80, category: 'tools', color: '#10b981' },
    { name: 'Financial Documentation', level: 85, category: 'tools', color: '#f59e0b' }
  ];

  // Filtering logic
  const filteredSkills = activeCategory === 'all' 
    ? skillData 
    : skillData.filter(skill => skill.category === activeCategory);

  // Grouping skills for layout helper
  const uniqueFilteredSkills = filteredSkills.filter((value, index, self) =>
    self.findIndex(v => v.name === value.name) === index
  );

  return (
    <section id="skills" className="py-5 position-relative">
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
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-secondary mt-2">A breakdown of my technical toolkit, programming experience, and professional strengths.</p>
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

        {/* Categories Tabs */}
        <div className="d-flex justify-content-center mb-5">
          <Nav 
            className="p-1 rounded-pill border"
            style={{ 
              background: 'rgba(255, 255, 255, 0.03)',
              borderColor: 'var(--border-color)',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}
          >
            {categories.map((cat) => (
              <Nav.Item key={cat.id}>
                <button
                  onClick={() => setActiveCategory(cat.id)}
                  className={`btn rounded-pill px-3 py-2 d-flex align-items-center gap-2 border-0`}
                  style={{
                    color: activeCategory === cat.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                    background: activeCategory === cat.id ? 'var(--gradient-primary)' : 'transparent',
                    boxShadow: activeCategory === cat.id ? '0 4px 12px rgba(168, 85, 247, 0.3)' : 'none',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  {cat.icon}
                  <span className="d-none d-sm-inline">{cat.name}</span>
                </button>
              </Nav.Item>
            ))}
          </Nav>
        </div>

        {/* Skills Cards Grid */}
        <Row className="gy-4">
          <AnimatePresence mode="popLayout">
            {uniqueFilteredSkills.map((skill, idx) => (
              <Col lg={4} md={6} key={skill.name}>
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div 
                    className="glass-card p-4 border text-start"
                    style={{ position: 'relative', overflow: 'hidden' }}
                  >
                    {/* Corner accent color glow */}
                    <div 
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '4px',
                        height: '100%',
                        background: skill.color,
                        opacity: 0.8
                      }}
                    />

                    <div className="skill-bar-wrapper">
                      <div className="skill-bar-header">
                        <span style={{ fontWeight: 600, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                          {skill.name}
                        </span>
                        <span style={{ fontWeight: 600, color: skill.color, fontSize: '0.95rem' }}>
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className="skill-bar-track mt-2">
                        <motion.div 
                          className="skill-bar-progress" 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          style={{
                            background: `linear-gradient(90deg, var(--accent-blue) 0%, ${skill.color} 100%)`
                          }}
                        />
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-secondary border-opacity-10">
                      <span className="text-uppercase text-muted" style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '1px' }}>
                        {skill.category === 'frontend' && 'Frontend Tech'}
                        {skill.category === 'programming' && 'Core Programming'}
                        {skill.category === 'database' && 'Database System'}
                        {skill.category === 'tools' && 'Operations / Tools'}
                      </span>
                      <small className="text-secondary" style={{ fontSize: '0.8rem' }}>
                        {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Proficient' : 'Intermediate'}
                      </small>
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))}
          </AnimatePresence>
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
