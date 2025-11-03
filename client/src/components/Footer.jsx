import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="footer-text">
            <p>
              Built with <FaHeart className="heart-icon" /> by{' '}
              <span className="footer-name">Mudumal Keshava Reddy</span>
            </p>
            <p className="footer-copyright">
              © {currentYear} All rights reserved
            </p>
          </div>

          <div className="footer-social">
            <a
              href="https://www.linkedin.com/in/m-keshava-reddy"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/mkeshavareddy"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <FaGithub />
            </a>
            <a
              href="mailto:reddykeshav807@gmail.com"
              className="footer-social-link"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

