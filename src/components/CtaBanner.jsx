import React from 'react';
import { motion } from 'framer-motion';

const CtaBanner = () => {
  return (
    <section style={{ padding: 'var(--space-12) 0', position: 'relative' }}>
      {/* Decorative blobs for glassmorphism effect */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '500px',
        height: '500px',
        background: 'rgba(148, 163, 184, 0.13)', // Subtle slate/gray blob
        filter: 'blur(80px)',
        zIndex: 0,
        pointerEvents: 'none',
        borderRadius: '50%'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '20%',
        width: '400px',
        height: '400px',
        background: 'rgba(71, 85, 105, 0.2)', // Darker slate/gray blob
        filter: 'blur(80px)',
        zIndex: 0,
        pointerEvents: 'none',
        borderRadius: '50%'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          style={{
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.5) 100%)', // More transparent glass
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255, 255, 255, 0)',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            display: 'flex',
            flexWrap: 'wrap',
            boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.5), 0 0 0 1px rgba(255,255,255,0.05) inset'
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {/* Left side: Text & Actions */}
          <div style={{
            flex: '1 1 500px',
            padding: 'clamp(1.5rem, 5vw, 3rem) clamp(1.5rem, 5vw, 3.5rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <span className="section-badge" style={{ background: '#FFFFFF', margin: 0 }}>
                Start Building Today
              </span>
            </div>

            <h2 style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
              color: '#FFFFFF',
              marginBottom: '1rem',
              fontWeight: '500',
              lineHeight: '1.2'
            }}>
              Ready to unlock top-tier engineering talent?
            </h2>

            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              lineHeight: '1.5',
              marginBottom: '1.5rem',
              maxWidth: '480px'
            }}>
              Join innovative enterprises scaling their digital products with Codisha Labs' elite development teams.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#" className="btn-secondary" style={{ padding: '0.8rem 1.5rem', fontSize: '0.95rem' }}>
                Schedule a Consultation
              </a>
              <a href="#" className="btn-primary" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', padding: '0.8rem 1.5rem', fontSize: '0.95rem' }}>
                View Pricing
              </a>
            </div>
          </div>

          {/* Right side: Abstract Graphic */}
          <div style={{
            flex: '1 1 450px',
            minHeight: '250px',
            backgroundColor: 'transparent',
            overflow: 'hidden',
            position: 'relative'
          }}>
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
              alt="Unlock Top Talent"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;
