import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Users, Clock } from 'lucide-react';

const values = [
  {
    icon: <Target size={26} color="#A78BFA" />,
    title: 'Mission-Driven',
    description: 'We exist to connect world-class engineering talent from Odisha to global high-growth ventures.'
  },
  {
    icon: <Heart size={26} color="#F472B6" />,
    title: 'Craft & Precision',
    description: 'We treat software as an art form — clean abstractions, zero tech debt, and extreme performance.'
  },
  {
    icon: <Users size={26} color="#60A5FA" />,
    title: 'Talent-First Culture',
    description: 'We nurture elite developers with progressive 6-4 work-week models and continuous mastery programs.'
  },
  {
    icon: <Clock size={26} color="#FBBF24" />,
    title: 'Velocity Without Compromise',
    description: 'Our rapid 7-day deployment framework gets your product to production before competitors finish scoping.'
  },
];

const timeline = [
  { year: '2023', title: 'Genesis in Bhubaneswar', desc: 'Founded with a bold mission to build an elite software engineering studio in Odisha.' },
  { year: '2024', title: 'Scale & Venture Partnerships', desc: 'Engineered high-scale core systems for 25+ fast-growing tech companies.' },
  { year: '2025', title: 'AI & Distributed Systems', desc: 'Expanded into autonomous AI pipelines, specialized RAG frameworks, and multi-cloud ops.' },
  { year: '2026', title: 'Global Talent Network', desc: 'Now powering 150+ web platforms and AI applications with 20k+ specialists network.' },
];

const AboutPage = () => {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-badge">Our Manifesto</span>
          <h1>Rooted in Odisha, Built for the World</h1>
          <p>
            We are redefining software engineering by pairing deeply grounded values with cutting-edge digital craftsmanship.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section style={{ padding: '0 0 6rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="section-title">Our Core Principles</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              The foundational standards that define how we engineer, collaborate, and deliver.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.8rem'
          }}>
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{ padding: '2.5rem 2rem', textAlign: 'center' }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '54px',
                  height: '54px',
                  color: 'var(--color-text-primary)',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  marginBottom: '1.4rem',
                }}>
                  {val.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.6rem', color: 'var(--color-text-primary)' }}>
                  {val.title}
                </h3>
                <p style={{ color: '#94A3B8', lineHeight: '1.65', fontSize: '0.94rem' }}>
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section style={{ padding: '4rem 0 6rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="section-title">The Journey</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{ padding: '1.8rem 2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
                  color: '#FFFFFF',
                  padding: '0.4rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: '800',
                  fontSize: '0.9rem',
                  boxShadow: '0 0 15px rgba(139, 92, 246, 0.4)',
                  flexShrink: 0,
                  marginTop: '2px'
                }}>
                  {item.year}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--color-text-primary)', marginBottom: '0.4rem' }}>
                    {item.title}
                  </h4>
                  <p style={{ color: '#94A3B8', fontSize: '0.94rem', lineHeight: '1.65' }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
