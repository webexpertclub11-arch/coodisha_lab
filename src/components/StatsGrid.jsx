import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Specialists Network', value: '20k+', sub: 'Pre-vetted engineers', glowColor: '56, 189, 248' }, // Cyan
  { label: 'Fast Deployment', value: '7 Days', sub: 'From idea to production', glowColor: '139, 92, 246' }, // Purple
  { label: 'Client Satisfaction', value: '99.4%', sub: 'Over 120+ enterprises', glowColor: '251, 191, 36' }, // Amber
  { label: 'Scalable Ecosystems', value: '150+', sub: 'Apps delivered globally', glowColor: '244, 114, 182' }, // Pink
];

const StatsGrid = () => {
  return (
    <section style={{ padding: '4rem 1rem', position: 'relative', overflow: 'hidden' }}>
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
        }}>
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              style={{
                '--glow-color': stat.glowColor,
                padding: '1.5rem 1rem', // Reduced padding for a more compact look
                textAlign: 'center',
                /* Apple visionOS Dark Material Approximation */
                background: 'linear-gradient(145deg, rgba(70, 70, 70, 0.2) 0%, rgba(30, 30, 30, 0.25) 100%)',
                backdropFilter: 'blur(40px) saturate(150%)',
                WebkitBackdropFilter: 'blur(40px) saturate(150%)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '1.5rem', // Slightly smaller radius to match compact size
                /* Soft ambient shadow, no heavy blocky drops */
                boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.2), 0 8px 32px rgba(0,0,0,0.05)',
                position: 'relative',
                overflow: 'hidden'
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ 
                y: -5, 
                /* Dynamic colored enlighten effect */
                background: `linear-gradient(145deg, rgba(${stat.glowColor}, 0.15) 0%, rgba(40, 40, 40, 0.3) 100%)`,
                boxShadow: `inset 0 1px 2px rgba(255, 255, 255, 0.4), inset 0 0 30px rgba(${stat.glowColor}, 0.3), 0 15px 40px rgba(${stat.glowColor}, 0.15)` 
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '60px', // Smaller line
                height: '2px',
                background: `linear-gradient(90deg, transparent, rgb(${stat.glowColor}), transparent)`
              }} />
              
              <div style={{
                fontSize: 'clamp(2rem, 3vw, 2.5rem)', // Reduced font size for the large number
                fontWeight: '800',
                color: '#FFFFFF',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
                lineHeight: '1.1'
              }}>
                {stat.value}
              </div>

              <div style={{
                fontSize: '0.95rem',
                fontWeight: '600',
                color: 'rgba(255, 255, 255, 0.9)',
                marginTop: '0.4rem',
              }}>
                {stat.label}
              </div>

              <div style={{
                fontSize: '0.75rem',
                color: 'rgba(255, 255, 255, 0.6)',
                marginTop: '0.2rem',
              }}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsGrid;
