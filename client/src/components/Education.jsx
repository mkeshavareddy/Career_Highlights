import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaAward } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const educations = [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Woxsen University',
      location: 'Hyderabad, Telangana',
      period: '2021 – 2025',
      gpa: 'GPA: 3.0/4.0',
      description: 'Pursuing Bachelor of Technology with focus on Computer Science, AI, and Software Engineering'
    },
    {
      degree: 'Higher Secondary Education (SSC)',
      institution: 'Narayana Group of Institutes',
      location: 'Hyderabad, Telangana',
      period: '2019 – 2021',
      gpa: 'Percentage: 96.4%',
      description: 'Completed Higher Secondary Education with exceptional academic performance'
    }
  ];

  return (
    <section id="education" className="education" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Academic journey and achievements
        </motion.p>

        <div className="education-timeline">
          {educations.map((edu, index) => (
            <motion.div
              key={index}
              className="education-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="education-icon">
                <FaGraduationCap />
              </div>
              <div className="education-content">
                <div className="education-header">
                  <h3 className="degree">{edu.degree}</h3>
                  <span className="gpa-badge">
                    <FaAward /> {edu.gpa}
                  </span>
                </div>
                <h4 className="institution">{edu.institution}</h4>
                <div className="education-meta">
                  <span className="meta-item">
                    <FaMapMarkerAlt /> {edu.location}
                  </span>
                  <span className="meta-item">
                    <FaCalendarAlt /> {edu.period}
                  </span>
                </div>
                <p className="education-description">{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

