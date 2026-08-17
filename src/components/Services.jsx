import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Layout, CheckCircle, ArrowRight } from 'lucide-react';
import styles from './Services.module.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    }
  }
};

const leftCardVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: 'spring', stiffness: 60, damping: 20, mass: 1 } 
  }
};

const rightCardVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: 'spring', stiffness: 60, damping: 20, mass: 1 } 
  }
};

const Services = () => {
  return (
    <section className={styles.servicesSection}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: 'var(--space-12)' }}>
          <div className="section-badge">
            <span>Centralized Operational System</span>
          </div>
          <h2 className="section-title">End-to-End Delivery <br /> Architecture</h2>
        </div>

        <motion.div 
          className={styles.bentoGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
        >
          {/* Left Column (4 smaller cards) */}
          <div className={styles.leftColumn}>
            
            <motion.div className={styles.serviceCard} variants={leftCardVariants}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}><Code size={20} /></div>
                <h3>Web Ecosystems</h3>
              </div>
              <p>Scalable React & Next.js web applications tailored for enterprise performance.</p>
            </motion.div>

            <motion.div className={styles.serviceCard} variants={leftCardVariants}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}><Database size={20} /></div>
                <h3>AI & Machine Learning</h3>
              </div>
              <p>Automate document analysis and workflows with intelligent LLM integrations.</p>
            </motion.div>

            <motion.div className={styles.serviceCard} variants={leftCardVariants}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}><Layout size={20} /></div>
                <h3>Custom Dashboards</h3>
              </div>
              <p>Centralized internal tools and admin panels for seamless data governance.</p>
            </motion.div>

            <motion.div className={styles.serviceCard} variants={leftCardVariants}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}><Cloud size={20} /></div>
                <h3>Cloud & DevOps</h3>
              </div>
              <p>AWS/GCP architectures with zero-downtime CI/CD deployment pipelines.</p>
            </motion.div>

          </div>

          {/* Right Column (1 Large Highlight Card) */}
          <motion.div 
            className={styles.largeCard}
            variants={rightCardVariants}
          >
            <div className={styles.placeholderImage} style={{ padding: 0, overflow: 'hidden' }}>
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" 
                alt="Sprint Tracker Mockup" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            
            <div className={styles.largeCardContent}>
              <h3>Sprint & Delivery Tracking</h3>
              <p>Gain absolute visibility into your project's lifecycle. Our dashboard keeps you aligned with daily commits and weekly deliverables.</p>
              
              <ul className={styles.featureList}>
                <li><CheckCircle size={16} className={styles.checkIcon} /> Real-time progress monitoring</li>
                <li><CheckCircle size={16} className={styles.checkIcon} /> Direct developer communication</li>
                <li><CheckCircle size={16} className={styles.checkIcon} /> Automated QA reporting</li>
              </ul>
              
              <a href="#" className={styles.learnMore}>
                Explore Dashboard <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
