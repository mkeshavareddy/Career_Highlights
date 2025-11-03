import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaJava, 
  FaPython, 
  FaJs, 
  FaReact, 
  FaNodeJs, 
  FaGitAlt,
  FaCode
} from 'react-icons/fa';
import { 
  SiMongodb, 
  SiPostgresql, 
  SiTensorflow, 
  SiSpring,
  SiReact,
  SiCplusplus
} from 'react-icons/si';
import Card3D from './Card3D.jsx';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', icon: <FaJava />, level: 85, color: '#ed8b00' },
        { name: 'Python', icon: <FaPython />, level: 90, color: '#3776ab' },
        { name: 'JavaScript', icon: <FaJs />, level: 85, color: '#f7df1e' },
        { name: 'C++', icon: <SiCplusplus />, level: 80, color: '#00599c' },
        { name: 'C', icon: <FaCode />, level: 75, color: '#a8b9cc' }
      ]
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'MERN Stack', icon: <FaReact />, level: 80, color: '#61dafb' },
        { name: 'React Native', icon: <SiReact />, level: 60, color: '#61dafb' },
        { name: 'Node.js', icon: <FaNodeJs />, level: 80, color: '#339933' },
        { name: 'SpringBoot', icon: <SiSpring />, level: 70, color: '#6db33f' }
      ]
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, level: 75, color: '#47a248' },
        { name: 'PostgreSQL', icon: <SiPostgresql />, level: 80, color: '#336791' },
        { name: 'Git', icon: <FaGitAlt />, level: 85, color: '#f05032' }
      ]
    },
    {
      title: 'AI/ML',
      skills: [
        { name: 'Machine Learning', icon: <SiTensorflow />, level: 85, color: '#ff6f00' },
        { name: 'Deep Learning', icon: <SiTensorflow />, level: 80, color: '#ff6f00' },
        { name: 'TensorFlow', icon: <SiTensorflow />, level: 85, color: '#ff6f00' },
        { name: 'LLMs & RAG', icon: <FaPython />, level: 75, color: '#3776ab' }
      ]
    }
  ];

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Technical Skills
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A comprehensive toolkit for building modern applications
        </motion.p>

        <div className="skills-container">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + catIndex * 0.1 }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + catIndex * 0.1 + index * 0.05 }}
                  >
                    <Card3D className="skill-item-wrapper" intensity={15}>
                      <div className="skill-item">
                        <div className="skill-icon" style={{ color: skill.color }}>
                          {skill.icon}
                        </div>
                        <div className="skill-info">
                          <span className="skill-name">{skill.name}</span>
                          <div className="skill-bar">
                            <motion.div
                              className="skill-progress"
                              initial={{ width: 0 }}
                              animate={inView ? { width: `${skill.level}%` } : {}}
                              transition={{ duration: 1, delay: 0.5 + catIndex * 0.1 + index * 0.05 }}
                              style={{ background: skill.color }}
                            />
                          </div>
                          <span className="skill-level">{skill.level}%</span>
                        </div>
                      </div>
                    </Card3D>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="concepts-section"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h3 className="concepts-title">Core Concepts</h3>
          <div className="concepts-grid">
            {['Object-Oriented Programming', 'Database Management', 'RESTful APIs', 'Agile Development', 'Version Control', 'CI/CD'].map((concept, index) => (
              <motion.span
                key={index}
                className="concept-tag"
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                {concept}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

