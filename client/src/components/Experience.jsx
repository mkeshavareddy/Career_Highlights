import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const experiences = [
    {
      company: 'Tech Bharth AI',
      position: 'AI Intern',
      location: 'Remote',
      period: 'Sep 2025 – Present',
      description: [
        'Working on AI model development and implementation of Large Language Models (LLMs)',
        'Researching and applying Retrieval-Augmented Generation (RAG) techniques to improve model performance',
        'Contributing to real-time deployment and performance testing of AI applications'
      ],
      color: '#6366f1'
    },
    {
      company: 'Integrade Solutions',
      position: 'Frontend Developer Intern',
      location: 'Remote',
      period: 'Jun 2025 – Aug 2025',
      description: [
        'Built user interfaces using React.js with modern best practices',
        'Integrated PostgreSQL for database management and backend services',
        'Collaborated in an agile team to deliver features in short sprints'
      ],
      color: '#8b5cf6'
    }
  ];

  return (
    <section id="experience" className="experience" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Professional Experience
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Building experience through internships and real-world projects
        </motion.p>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
            >
              <div className="timeline-card">
                <div className="timeline-marker" style={{ background: exp.color }}></div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h3 className="company-name">{exp.company}</h3>
                    <span className="position">{exp.position}</span>
                  </div>
                  <div className="timeline-meta">
                    <span className="period">
                      <FaCalendarAlt /> {exp.period}
                    </span>
                    <span className="location">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                  </div>
                  <ul className="timeline-description">
                    {exp.description.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

