import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        
        <div className={styles.topSection}>
          <div className={styles.brandInfo}>
            <Logo />
            <p className={styles.tagline}>
              Replace fragmented processes with one structured engineering pipeline built for modern growth.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">
                <FaTwitter size={18} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                <FaLinkedin size={18} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="GitHub">
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          <div className={styles.linksGrid}>
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Solutions</h4>
              <ul className={styles.linkList}>
                <li><Link to="/services">Web Ecosystems</Link></li>
                <li><Link to="/services">AI & Machine Learning</Link></li>
                <li><Link to="/services">Custom Dashboards</Link></li>
                <li><Link to="/services">Cloud & DevOps</Link></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Company</h4>
              <ul className={styles.linkList}>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/portfolio">Case Studies</Link></li>
                <li><Link to="/industries">Industries</Link></li>
                <li><Link to="/careers">Careers</Link></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Resources</h4>
              <ul className={styles.linkList}>
                <li><Link to="/contact">Contact Sales</Link></li>
                <li><Link to="#">Documentation</Link></li>
                <li><Link to="#">Support</Link></li>
                <li><Link to="#">System Status</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Codisha Labs. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        
      </div>
      
      {/* Giant Logo Full Width */}
      <div className={styles.giantLogoContainer}>
        <span className={styles.giantLogo} data-text="Coodisha Labs">Coodisha Labs</span>
      </div>
    </footer>
  );
};

export default Footer;
