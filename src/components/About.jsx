import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, ShieldCheck, Award } from 'lucide-react';
import styles from './About.module.css';

const highlights = [
  {
    icon: <Zap size={24} color="#FBBF24" />,
    glowColor: '251, 191, 36',
    title: 'Rapid 7-Day Deployments',
    description: 'We eliminate bloated agile overhead to ship production-grade architectures at blistering velocity.'
  },
  {
    icon: <Sparkles size={24} color="#C084FC" />,
    glowColor: '192, 132, 252',
    title: 'Silicon-Valley Grade Code',
    description: 'Every codebase is handcrafted with clean design patterns, modularity, and comprehensive test coverage.'
  },
  {
    icon: <ShieldCheck size={24} color="#60A5FA" />,
    glowColor: '96, 165, 250',
    title: 'Battle-Tested Infrastructure',
    description: 'Built for millions of requests with automated autoscaling, DDOS protection, and high-security compliance.'
  },
  {
    icon: <Award size={24} color="#F472B6" />,
    glowColor: '244, 114, 182',
    title: 'Dedicated Talent Squads',
    description: 'Direct access to senior full-stack architects and AI engineers dedicated exclusively to your roadmap.'
  }
];

const About = () => {
  return (
    <section id="about" className={styles.aboutSection} style={{ overflow: 'hidden' }}>
      
      {/* Decorative ambient blobs for visionOS glassmorphism refraction */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '10%',
        width: '500px',
        height: '500px',
        background: 'rgba(56, 189, 248, 0.25)', // Vibrant cyan
        filter: 'blur(100px)',
        zIndex: 0,
        pointerEvents: 'none',
        borderRadius: '50%'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '5%',
        right: '15%',
        width: '450px',
        height: '450px',
        background: 'rgba(139, 92, 246, 0.25)', // Vibrant purple
        filter: 'blur(100px)',
        zIndex: 0,
        pointerEvents: 'none',
        borderRadius: '50%'
      }} />

      <div className={`container ${styles.aboutContainer}`} style={{ position: 'relative', zIndex: 1 }}>
        <div className={styles.header}>
          <span className="section-badge">Why Codisha Labs</span>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Engineering Excellence Meets Unstoppable Speed
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            style={{ margin: '0 auto' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            We empower founders and enterprises to bypass lengthy hiring cycles and instantly deploy pre-vetted senior software teams.
          </motion.p>
        </div>

        <div className={styles.grid}>
          {highlights.map((item, index) => (
            <motion.div 
              key={index}
              className={styles.glassCard}
              style={{ 
                '--glow-color': item.glowColor,
                padding: '2.5rem',
                /* Beautiful highly transparent glass without heavy block shadows */
                background: 'linear-gradient(145deg, rgba(70, 70, 70, 0.2) 0%, rgba(30, 30, 30, 0.25) 100%)',
                backdropFilter: 'blur(40px) saturate(150%)',
                WebkitBackdropFilter: 'blur(40px) saturate(150%)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '2rem',
                /* Soft ambient shadow, no heavy blocky drops */
                boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.2), 0 8px 32px rgba(0,0,0,0.05)',
                position: 'relative',
                overflow: 'hidden'
              }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -5, 
                /* Dynamic colored enlighten effect matching the icon */
                background: `linear-gradient(145deg, rgba(${item.glowColor}, 0.15) 0%, rgba(40, 40, 40, 0.3) 100%)`,
                boxShadow: `inset 0 1px 2px rgba(255, 255, 255, 0.4), inset 0 0 30px rgba(${item.glowColor}, 0.3), 0 15px 40px rgba(${item.glowColor}, 0.15)` 
              }}
            >
              <div className={styles.iconContainer}>
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDescription}>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
