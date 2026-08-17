import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'FinVault Core',
    category: 'FinTech Platform',
    description: 'High-throughput payment orchestration engine processing 1.2M daily transactions with sub-50ms latency.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    gradient: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(59, 130, 246, 0.25) 100%)',
    metrics: '99.99% Uptime'
  },
  {
    title: 'NeuroScribe AI',
    category: 'GenAI SaaS',
    description: 'Autonomous multi-agent document analysis and synthesis engine for enterprise compliance.',
    tags: ['Next.js', 'Python', 'FastAPI', 'LangChain'],
    gradient: 'linear-gradient(135deg, rgba(236, 72, 153, 0.3) 0%, rgba(139, 92, 246, 0.25) 100%)',
    metrics: '10x Faster Workflows'
  },
  {
    title: 'OmniTrack Cloud',
    category: 'Logistics ERP',
    description: 'Real-time fleet telemetry and smart routing platform coordinating 5,000+ commercial vehicles.',
    tags: ['TypeScript', 'Go', 'AWS', 'Docker'],
    gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.25) 0%, rgba(244, 114, 182, 0.25) 100%)',
    metrics: '34% Fuel Savings'
  },
  {
    title: 'PulseCare Health',
    category: 'HealthTech',
    description: 'HIPAA-compliant telemedicine platform with automated triaging and electronic health records.',
    tags: ['React', 'Node.js', 'WebRTC', 'MongoDB'],
    gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.25) 0%, rgba(59, 130, 246, 0.25) 100%)',
    metrics: '50k+ Consultations'
  },
  {
    title: 'TradeMatrix Pro',
    category: 'Trading Dashboard',
    description: 'Ultra-low latency institutional trading cockpit with live WebSocket order book streams.',
    tags: ['Next.js', 'Rust', 'WebSockets', 'Tailwind'],
    gradient: 'linear-gradient(135deg, rgba(167, 139, 250, 0.3) 0%, rgba(236, 72, 153, 0.25) 100%)',
    metrics: '<15ms Execution'
  },
  {
    title: 'SmartAgri IoT',
    category: 'AgriTech Suite',
    description: 'Precision farming telemetry suite aggregating moisture, weather, and yield predictive models.',
    tags: ['React', 'FastAPI', 'MQTT', 'TimescaleDB'],
    gradient: 'linear-gradient(135deg, rgba(34, 197, 94, 0.25) 0%, rgba(251, 191, 36, 0.25) 100%)',
    metrics: '28% Crop Yield Lift'
  },
];

const PortfolioPage = () => {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="section-badge">Case Studies</span>
          <h1>Proven Engineering DNA</h1>
          <p>
            Explore our track record of shipping market-leading software architectures for venture-backed disruptors and global brands.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 0 6rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2rem'
          }}>
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                className="glass-card"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div style={{
                  height: '200px',
                  background: project.gradient,
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '0.78rem',
                      fontWeight: '700',
                      color: '#FFFFFF',
                      background: 'rgba(0, 0, 0, 0.45)',
                      padding: '0.3rem 0.8rem',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid rgba(255, 255, 255, 0.15)'
                    }}>
                      {project.category}
                    </span>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'rgba(0, 0, 0, 0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(255, 255, 255, 0.15)'
                    }}>
                      <ExternalLink size={16} color="#FFFFFF" />
                    </div>
                  </div>

                  <div style={{
                    fontSize: '0.88rem',
                    fontWeight: '700',
                    color: '#C4B5FD',
                  }}>
                    Impact: {project.metrics}
                  </div>
                </div>

                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '0.6rem' }}>
                    {project.title}
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.94rem', lineHeight: '1.65', marginBottom: '1.5rem', flexGrow: 1 }}>
                    {project.description}
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {project.tags.map((tag, i) => (
                      <span key={i} style={{
                        fontSize: '0.78rem',
                        padding: '0.25rem 0.7rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: '#CBD5E1',
                        borderRadius: 'var(--radius-full)',
                        border: '1px solid rgba(255, 255, 255, 0.08)'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
