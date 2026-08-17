import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'FinVault Core',
    category: 'FinTech Platform',
    description: 'High-throughput payment orchestration engine processing 1.2M daily transactions.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'NeuroScribe AI',
    category: 'GenAI SaaS',
    description: 'Autonomous multi-agent document analysis for enterprise compliance.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'OmniTrack Cloud',
    category: 'Logistics ERP',
    description: 'Real-time fleet telemetry and smart routing platform coordinating vehicles.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'HealthSync Pro',
    category: 'HealthTech Platform',
    description: 'HIPAA-compliant telemedicine portal connecting patients with remote practitioners.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'EduNova Hub',
    category: 'EdTech Portal',
    description: 'Interactive learning management system supporting 50k+ concurrent students.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Nexus CRM',
    category: 'Enterprise CRM',
    description: 'AI-driven customer relationship manager with predictive churn analytics.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80',
  }
];

const CaseStudies = () => {
  return (
    <section style={{ backgroundColor: 'var(--bg-main)', overflow: 'hidden', paddingTop: 'var(--space-4)' }}>
      <style>
        {`
          @keyframes scrollMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-container {
            width: 100%;
            padding: 1rem 0;
            cursor: grab;
            overflow: hidden;
          }
          .marquee-track {
            display: flex;
            gap: 2rem;
            width: max-content;
            animation: scrollMarquee 120s linear infinite;
          }
          .marquee-container:hover .marquee-track {
            animation-play-state: paused;
          }
        `}
      </style>

      <div className="container" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)' }}>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ type: 'spring', stiffness: 60, damping: 20, mass: 1 }}
          >
            <div className="section-badge">
              <span>Core Capabilities</span>
            </div>
            <h2 className="section-title" style={{ margin: 0 }}>Proven Enterprise<br/>Implementations</h2>
          </motion.div>
          <div style={{ display: 'none', '@media(minWidth: 768px)': { display: 'block' } }}>
            <a href="#" className="btn-secondary">
              View All Case Studies
            </a>
          </div>
        </div>

        <div className="marquee-container">
          <div className="marquee-track">
            {[...projects, ...projects].map((project, idx) => (
              <div 
                key={idx}
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--border-subtle)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '397px', // Exactly 3 cards fit in 1256px container width with 2rem gaps
                  flexShrink: 0,
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {/* Preview Graphic Area */}
                <div style={{ 
                  height: '220px', 
                  backgroundColor: 'var(--bg-main)',
                  borderBottom: '1px solid var(--border-subtle)',
                  overflow: 'hidden'
                }}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                {/* Card Body */}
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--color-brand)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '1rem'
                  }}>
                    {project.category}
                  </div>
                  
                  <h3 style={{
                    fontSize: '1.4rem',
                    fontWeight: '600',
                    color: 'var(--color-text-primary)',
                    marginBottom: '0.8rem'
                  }}>
                    {project.title}
                  </h3>
                  
                  <p style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    marginBottom: '1.5rem',
                    flex: 1
                  }}>
                    {project.description}
                  </p>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--color-primary-dark)',
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    marginTop: 'auto'
                  }}>
                    Read Case Study <ArrowUpRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
