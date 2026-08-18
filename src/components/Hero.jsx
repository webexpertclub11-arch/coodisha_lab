import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import RobotScene from './RobotScene';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>

        {/* Badge shown ABOVE robot on mobile only */}
        <div className={`section-badge ${styles.badgeMobile}`}>
          <span className="badge-icon">✦</span>
          <span>Top-Tier Engineering Teams</span>
        </div>

        {/* Title shown ABOVE robot on mobile only */}
        <h1 className={styles.titleMobile}>
          Unlock Top Engineering Talent <br /> Your Thought Was Out of Reach
        </h1>

        <motion.div
          className={styles.heroContent}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge shown normally on desktop, hidden on mobile */}
          <div className={`section-badge ${styles.badgeDesktop}`}>
            <span className="badge-icon">✦</span>
            <span>Top-Tier Engineering Teams</span>
          </div>

          <h1 className={`${styles.mainTitle} ${styles.titleDesktop}`}>
            Unlock Top Engineering Talent <br /> Your Thought Was Out of Reach
          </h1>

          <p className={styles.subtitle}>
            Codisha Labs centralizes world-class developers, robust architecture, and seamless delivery into one structured partnership. Now just one click away.
          </p>

          <div className={styles.actionRow}>
            <Link to="/contact" className="btn-primary">
              Start Project
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-secondary">
              <PlayCircle size={18} className={styles.playIcon} />
              How it Works
            </Link>
          </div>
        </motion.div>

        {/* 3D Robot Scene */}
        <motion.div
          className={styles.mockupPlaceholder}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <RobotScene />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
