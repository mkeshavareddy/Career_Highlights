import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCode, FaBrain, FaRocket } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const features = [
    {
      icon: <FaCode />,
      title: 'Full Stack Development',
      description: 'Building scalable web applications using MERN stack with modern best practices.'
    },
    {
      icon: <FaBrain />,
      title: 'AI & ML Expertise',
      description: 'Developing LLMs, implementing RAG systems, and working with deep learning models.'
    },
    {
      icon: <FaRocket />,
      title: 'Innovation Driven',
      description: 'Always learning new technologies and solving complex problems with creative solutions.'
    }
  ];

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Passionate developer with a focus on AI, Machine Learning, and Full Stack Development
        </motion.p>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="about-description">
              I'm a <strong>Computer Science Engineering student</strong> at Woxsen University with a passion for 
              artificial intelligence, machine learning, and full-stack development. Currently, I'm working as an 
              <strong> AI Intern at Tech Bharth AI</strong>, where I'm developing Large Language Models and implementing 
              Retrieval-Augmented Generation (RAG) techniques.
            </p>
            <p className="about-description">
              My journey includes working as a <strong>Frontend Developer Intern at Integrade Solutions</strong>, 
              where I built user interfaces using React.js and integrated PostgreSQL databases. I've also published 
              research on <strong>Plant Disease Detection & Pesticide Recommendation</strong> using deep learning techniques.
            </p>
            <p className="about-description">
              I'm constantly learning and exploring new technologies to build innovative solutions that make a real impact.
            </p>
          </motion.div>

          <motion.div
            className="about-features"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

