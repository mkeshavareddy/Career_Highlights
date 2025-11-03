import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt, FaFlask, FaSeedling, FaRocket } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const projects = [
    {
      title: 'Plant Disease Detection & Pesticide Recommendation',
      description: 'A Flask-based application using deep learning to detect plant diseases and recommend appropriate pesticides. Utilized TensorFlow, Keras, and computer vision techniques for real-time plant health assessment.',
      tech: ['Flask', 'TensorFlow', 'Keras', 'OpenCV', 'Python', 'Pytesseract'],
      status: 'Published Paper',
      icon: <FaSeedling />,
      gradient: 'gradient-1'
    }
  ];

  const achievements = [
    {
      title: 'NASA Space Apps Challenge',
      description: 'Participated in online hackathon on NASA Space Apps Challenge conducted by ThinkAgain Labs',
      period: 'October 5-6, 2024',
      icon: <FaRocket />,
      gradient: 'gradient-2'
    }
  ];

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Projects & Achievements
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Showcasing innovative solutions and notable accomplishments
        </motion.p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className={`project-card ${project.gradient}`}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="project-icon">{project.icon}</div>
              <div className="project-badge">{project.status}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}

          {achievements.map((achievement, index) => (
            <motion.div
              key={`achievement-${index}`}
              className={`project-card achievement-card ${achievement.gradient}`}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="project-icon">{achievement.icon}</div>
              <div className="project-badge achievement-badge">Achievement</div>
              <h3 className="project-title">{achievement.title}</h3>
              <p className="project-description">{achievement.description}</p>
              <div className="project-period">{achievement.period}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

